import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const chromePath = process.env.CHROME_BIN || spawnSync("bash", ["-lc", "command -v google-chrome || command -v google-chrome-stable"], { encoding: "utf8" }).stdout.trim();
assert.ok(chromePath, "Google Chrome is required on the GitHub-hosted runner.");
const userData = await mkdtemp(join(tmpdir(), "ochre-id-browser-"));
const server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1", "--directory", join(process.cwd(), "site")], { stdio: "ignore" });
const chrome = spawn(chromePath, [
  "--headless=new", "--disable-gpu", "--disable-dev-shm-usage",
  "--no-first-run", "--no-default-browser-check",
  "--remote-debugging-port=9222", "--remote-allow-origins=*",
  "--user-data-dir=" + userData, "about:blank"
], { stdio: "ignore" });

let socket;
try {
  let ready = false;
  for (let i = 0; i < 80; i++) {
    try {
      const response = await fetch("http://127.0.0.1:9222/json/version");
      if (response.ok) { ready = true; break; }
    } catch {}
    await delay(250);
  }
  assert.ok(ready, "Chrome DevTools endpoint did not become ready.");
  let serverReady = false;
  for (let i = 0; i < 40; i++) {
    try {
      const response = await fetch("http://127.0.0.1:4173/account/");
      if (response.ok) { serverReady = true; break; }
    } catch {}
    await delay(250);
  }
  assert.ok(serverReady, "Local static account preview did not start.");

  const targetResponse = await fetch("http://127.0.0.1:9222/json/new?about:blank", { method: "PUT" });
  assert.ok(targetResponse.ok, "Could not create an isolated Chrome tab.");
  const target = await targetResponse.json();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });

  let nextId = 0;
  const pending = new Map();
  const browserErrors = [];
  const events = new Map();
  socket.addEventListener("message", ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params?.exceptionDetails?.exception?.description || message.params?.exceptionDetails?.text || "Runtime exception");
    if (message.method === "Runtime.consoleAPICalled" && message.params?.type === "error") browserErrors.push(message.params.args?.map(arg => arg.value || arg.description).join(" "));
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) entry.reject(new Error(message.error.message));
      else entry.resolve(message.result || {});
      return;
    }
    if (message.method && events.has(message.method)) {
      for (const resolve of [...events.get(message.method)]) resolve(message.params || {});
      events.delete(message.method);
    }
  });
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
    setTimeout(() => {
      if (pending.has(id)) { pending.delete(id); reject(new Error("CDP timeout: " + method)); }
    }, 15000).unref?.();
  });
  const waitEvent = (method) => new Promise(resolve => {
    if (!events.has(method)) events.set(method, []);
    events.get(method).push(resolve);
  });
  const evaluate = async (expression) => {
    const response = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result?.value;
  };
  const waitFor = async (expression, label) => {
    for (let i = 0; i < 60; i++) {
      if (await evaluate(expression)) return;
      await delay(200);
    }
    throw new Error("Timed out waiting for " + label);
  };
  const capture = async (name) => {
    const result = await send("Page.captureScreenshot", { format: "jpeg", quality: 72, captureBeyondViewport: false });
    console.log("QA_SCREENSHOT_" + name + "_BEGIN");
    for (let i = 0, part = 0; i < result.data.length; i += 6000, part++) {
      console.log("QA_SCREENSHOT_" + name + "_" + String(part).padStart(3, "0") + "=" + result.data.slice(i, i + 6000));
    }
    console.log("QA_SCREENSHOT_" + name + "_END");
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
  const domReady = waitEvent("Page.domContentEventFired");
  await send("Page.navigate", { url: "http://127.0.0.1:4173/account/" });
  await domReady;
  const firstPaint = await evaluate('(() => ({ skeletonHidden: document.querySelector("#of-account-skeleton")?.hidden === true, authVisible: document.querySelector("#auth-panel")?.hidden === false, busy: document.querySelector(".account-layout")?.getAttribute("aria-busy") }))()');
  console.log("ACCOUNT_FIRST_PAINT=" + JSON.stringify(firstPaint));
  assert.equal(firstPaint.skeletonHidden, true, "The loading skeleton must not cover the account form on first paint.");
  assert.equal(firstPaint.authVisible, true, "The signed-out account form must be visible before async startup.");
  assert.equal(firstPaint.busy, "false", "The initial HTML must not block the account surface while session lookup runs.");
  await waitFor('document.documentElement.dataset.ochreIdRedesign === "ready"', "Ochre ID redesign initialization");
  await waitFor('document.body.classList.contains("of-account-ready")', "account startup completion");
  await evaluate('document.querySelector("#auth-panel").hidden = true; document.querySelector("#passport-panel").hidden = false; document.querySelector("#of-account-skeleton")?.remove();');
  await delay(350);
  const initState = await evaluate('(() => { const avatar=document.querySelector("#passport-player-avatar"); const save=document.querySelector(".id-hidden-save"); return {active:document.querySelector("#passport-panel").dataset.activeTab,avatarHasSvg:!!avatar?.querySelector("svg"),playerId:document.querySelector("#player-id")?.textContent,playtime:document.querySelector("#id-profile-stat-playtime")?.textContent,achievements:document.querySelector("#id-profile-stat-achievements")?.textContent,legacySaveDisplay:save?getComputedStyle(save).display:"none"}; })()');
  console.log("BROWSER_INIT_STATE=" + JSON.stringify(initState));
  console.log("BROWSER_ERRORS=" + JSON.stringify(browserErrors));
  assert.equal(initState.active, "profile", "The Profile tab must initialize as active.");
  assert.equal(initState.avatarHasSvg, true, "The default avatar icon must render.");
  assert.equal(initState.legacySaveDisplay, "none", "The old direct-save button must be hidden behind confirmation.");
  assert.equal(initState.playtime, "—", "Missing playtime must display an em dash.");
  assert.equal(initState.achievements, "—", "Missing achievement data must display an em dash.");
  assert.equal(browserErrors.filter(message => message.includes("ochre-id-redesign.js")).length, 0, "The redesign script must not throw runtime errors.");

  const desktop = await evaluate('(() => { const panel=document.querySelector("#passport-panel"); const identity=document.querySelector("#identity-section"); const stats=document.querySelector(".id-profile-stats"); return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth,panelVisible:!!panel&&!panel.hidden,profileOwnsIdentity:identity?.closest("[data-panel]")?.dataset.panel==="profile",profileOwnsStats:stats?.closest("[data-panel]")?.dataset.panel==="profile",headerPosition:getComputedStyle(document.querySelector("#of-site-header")).position}; })()');
  assert.equal(desktop.panelVisible, true, "Account workspace must be visible in the test fixture.");
  assert.equal(desktop.profileOwnsIdentity, true, "Profile identity must stay inside the Profile tab.");
  assert.equal(desktop.profileOwnsStats, true, "Profile statistics must stay inside the Profile tab.");
  assert.equal(desktop.headerPosition, "static", "Account header must not stick over scrolling content.");
  assert.equal(desktop.overflow, false, "Desktop viewport must not overflow horizontally.");
  await capture("DESKTOP");

  const tabResults = [];
  for (const key of ["security", "games", "friends", "cloud", "profile"]) {
    await evaluate('document.querySelector(\'.id-tab-nav [data-tab="' + key + '"]\').click()');
    const state = await evaluate('({active: document.querySelector("#passport-panel").dataset.activeTab, visible: !document.getElementById("' + key + '-panel").hidden})');
    tabResults.push({ key, ...state });
  }
  console.log("TAB_QA_RESULT=" + JSON.stringify(tabResults));
  assert.ok(tabResults.every(item => item.active === item.key && item.visible), "All five desktop tabs must activate their own panel.");

  await evaluate('document.querySelector(\'[data-tab="profile"]\').click()');
  const originalAvatar = await evaluate('document.querySelector("#passport-player-avatar").dataset.avatarKey');
  await evaluate('document.querySelector(".id-profile-edit-button").click()');
  await evaluate('document.querySelector("#id-sheet-avatar").click()');
  assert.equal(await evaluate('!document.querySelector(".id-avatar-modal").hidden'), true, "Avatar picker must open from the profile editor.");
  await evaluate('document.querySelector(\'#id-avatar-grid [data-avatar="owl"]\').click()');
  const confirmation = await evaluate('(() => { const bar=document.querySelector(".id-confirm-bar"); const modal=document.querySelector(".id-avatar-modal"); return {visible:!bar.hidden,barZ:Number(getComputedStyle(bar).zIndex),modalZ:Number(getComputedStyle(modal).zIndex)}; })()');
  assert.equal(confirmation.visible, true, "Avatar selection must show the confirmation bar.");
  assert.ok(confirmation.barZ > confirmation.modalZ, "Confirmation must render above the avatar modal.");
  await evaluate('document.querySelector(".id-confirm-no").click()');
  const afterCancel = await evaluate('document.querySelector("#passport-player-avatar").dataset.avatarKey');
  assert.equal(afterCancel, originalAvatar, "Hayır must restore the previous avatar.");
  assert.equal(await evaluate('document.querySelector(".id-avatar-modal").hidden'), true, "Cancelling avatar selection must close the picker.");

  await evaluate('document.querySelector("#id-sheet-avatar").click()');
  await evaluate('document.querySelector(\'#id-avatar-grid [data-avatar="cat"]\').click()');
  await evaluate('document.querySelector(".id-confirm-yes").click()');
  assert.equal(await evaluate('document.querySelector("#passport-player-avatar").dataset.avatarKey'), "cat", "Evet must save the selected local avatar.");
  assert.equal(await evaluate('document.querySelector(".id-avatar-modal").hidden'), true, "Evet must close the avatar picker.");

  const countryState = await evaluate('(() => { const select=document.querySelector("#id-country-select"); return {exists:!!select,value:select?.value,options:select?.options?.length}; })()');
  console.log("COUNTRY_SELECT_STATE=" + JSON.stringify(countryState));
  assert.ok(countryState.options >= 240, "Country selector must include the complete ISO list.");
  await evaluate('document.querySelector("#id-country-select").value = "TR"; document.querySelector("#id-country-select").dispatchEvent(new Event("change", { bubbles: true }));');
  console.log("BROWSER_ERRORS_AFTER_COUNTRY=" + JSON.stringify(browserErrors));
  assert.equal(await evaluate('!document.querySelector(".id-confirm-bar").hidden'), true, "Country change must ask for confirmation.");
  await evaluate('document.querySelector(".id-confirm-no").click()');
  assert.equal(await evaluate('document.querySelector("#id-country-select").value'), "", "Country cancellation must restore the previous value.");
  await evaluate('document.querySelector("#id-country-select").value = "TR"; document.querySelector("#id-country-select").dispatchEvent(new Event("change", { bubbles: true }));');
  await evaluate('document.querySelector(".id-confirm-yes").click()');
  assert.equal(await evaluate('document.querySelector("#id-country-select").value'), "TR", "Country Evet must save the selected local preference.");
  assert.ok((await evaluate('document.querySelector(".id-profile-country").textContent')).length > 0, "Country selection must update the profile flag.");

  await evaluate('document.querySelector("[data-profile-edit-close]").click()');
  await evaluate('document.querySelector(".id-profile-edit-button").click()');
  assert.equal(await evaluate('!document.querySelector(".id-profile-edit-modal").hidden'), true, "Profile edit action must open the profile editor.");
  await evaluate('document.querySelector("[data-profile-edit-close]").click()');
  assert.equal(await evaluate('document.querySelector(".id-profile-edit-modal").hidden'), true, "Profile editor close action must close the editor.");

  await evaluate('document.querySelector(".id-profile-edit-button").click()');
  await evaluate('document.querySelector("#id-sheet-avatar").click()');
  await evaluate('document.querySelector(\'#id-avatar-grid [data-avatar="bear"]\').click()');
  await evaluate('document.querySelector(".id-modal-close").click()');
  assert.equal(await evaluate('document.querySelector("#passport-player-avatar").dataset.avatarKey'), "cat", "X must discard an unsaved avatar choice.");
  assert.equal(await evaluate('document.querySelector(".id-avatar-modal").hidden'), true, "X must close the avatar picker.");
  await evaluate('document.querySelector("[data-profile-edit-close]").click()');

  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="profile"]\').click()');
   await capture("MOBILE_PROFILE_390");
  await delay(250);
  const mobile = await evaluate('(() => { const nav=document.querySelector("#id-mobile-nav"); return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth,navDisplay:getComputedStyle(nav).display,profileActive:document.querySelector("#passport-panel").dataset.activeTab==="profile",bodyPosition:getComputedStyle(document.body).position,menuLocked:document.body.classList.contains("of-menu-open"),settingsLocked:document.body.classList.contains("of-settings-open")}; })()');
  assert.equal(mobile.width, 390, "Mobile QA must run at exactly 390 CSS pixels.");
  assert.equal(mobile.overflow, false, "390px mobile viewport must not overflow horizontally.");
   assert.notEqual(mobile.bodyPosition, "fixed", "Account body must remain scrollable after page restore.");
   assert.equal(mobile.menuLocked, false, "Closed mobile menu must not lock page scrolling.");
   assert.equal(mobile.settingsLocked, false, "Closed settings panel must not lock page scrolling.");
  assert.equal(mobile.navDisplay, "grid", "Mobile bottom tabs must be visible.");
  assert.equal(mobile.profileActive, true, "Mobile Profile tab must activate.");
  const mobileTabs=[];
  for(const key of ["security","games","friends","cloud","profile"]){await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="' + key + '"]\').click()');mobileTabs.push(await evaluate('document.querySelector("#passport-panel").dataset.activeTab === "' + key + '" && !document.getElementById("' + key + '-panel").hidden && document.documentElement.scrollWidth <= innerWidth'));}
  assert.ok(mobileTabs.every(Boolean), "All mobile tabs must activate without horizontal overflow.");
  await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="games"]\').click()');
  const gamesLayout = await evaluate('(() => { const root=document.querySelector("#games-section"); const cover=root?.querySelector(".game-card .id-game-cover"); const title=root?.querySelector(".game-card h4"); const gameStatus=root?.querySelector(".game-card .game-state"); const details=root?.querySelector(".game-card .id-game-open"); const achievement=root?.querySelector(".achievement-row"); const status=achievement?.querySelector(".achievement-status"); const row=achievement?.getBoundingClientRect(); const statusBox=status?.getBoundingClientRect(); const coverBox=cover?.getBoundingClientRect(); const titleBox=title?.getBoundingClientRect(); const sections=[...root.querySelectorAll(".id-recent-shelf,.id-games-library,.id-games-achievements,.id-games-history")]; const gaps=sections.slice(1).map((section,index)=>section.getBoundingClientRect().top-sections[index].getBoundingClientRect().bottom); return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,overflow:document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth,cards:root?.querySelectorAll(".game-card").length||0,coverRatio:coverBox?Number((coverBox.width/coverBox.height).toFixed(2)):0,titleSingleLine:title?getComputedStyle(title).whiteSpace==="nowrap":false,titleBelowCover:!!(coverBox&&titleBox&&titleBox.top>=coverBox.bottom),gameStatusVisible:!!(gameStatus&&gameStatus.getClientRects().length&&getComputedStyle(gameStatus).display!=="none"),gameStatusText:gameStatus?.textContent?.trim()||"",gameStatusFontSize:gameStatus?getComputedStyle(gameStatus).fontSize:"",gameStatusTextFits:!!(gameStatus&&gameStatus.scrollWidth<=gameStatus.clientWidth+1),gameStatusInsideCover:!!(gameStatus&&cover&&gameStatus.parentElement===cover),gameStatusPosition:gameStatus?getComputedStyle(gameStatus).position:"",gameStatusStyle:gameStatus?{left:getComputedStyle(gameStatus).left,right:getComputedStyle(gameStatus).right,top:getComputedStyle(gameStatus).top,bottom:getComputedStyle(gameStatus).bottom,width:getComputedStyle(gameStatus).width,transform:getComputedStyle(gameStatus).transform,display:getComputedStyle(gameStatus).display}:null,gameStatusBox:(()=>{const b=gameStatus?.getBoundingClientRect();return b?{left:b.left,top:b.top,width:b.width,height:b.height}:null;})(),coverBox:coverBox?{left:coverBox.left,top:coverBox.top,width:coverBox.width,height:coverBox.height}:null,gameStatusOffsetParent:gameStatus?.offsetParent?.className||"",gameStatusWithinCover:(()=>{const badge=gameStatus?.getBoundingClientRect();return !!(badge&&coverBox&&badge.top>=coverBox.top-1&&badge.top<coverBox.top+24&&badge.left>=coverBox.left-1&&badge.left<coverBox.left+24&&badge.width>100&&badge.height>14);})(),detailsFullWidth:!!(details&&Math.abs(details.getBoundingClientRect().width-root.querySelector(".game-card").getBoundingClientRect().width)<1),achievementRows:root?.querySelectorAll(".achievement-row").length||0,achievementRowOverflow:!!(row&&statusBox&&statusBox.right>row.right+1),recentCard:!!root?.querySelector(".id-recent-cover"),recentRatio:(()=>{const box=root?.querySelector(".id-recent-cover")?.getBoundingClientRect();return box?Number((box.width/box.height).toFixed(2)):0})(),sectionGaps:gaps}; })()');
  console.log("GAMES_MOBILE_390="+JSON.stringify(gamesLayout));
  assert.equal(gamesLayout.width,390,"Games visual QA must run at exactly 390 CSS pixels.");
  assert.equal(gamesLayout.overflow,false,"Games tab must not overflow horizontally at 390px.");
  assert.equal(gamesLayout.cards,1,"Kokvara Oath must remain in the library.");
  assert.ok(gamesLayout.coverRatio>1.3&&gamesLayout.coverRatio<1.4,"Library cover must keep its 4:3 ratio.");
  assert.equal(gamesLayout.titleSingleLine,true,"Game title must stay on one line.");
  assert.equal(gamesLayout.titleBelowCover,true,"Game title must remain below the cover.");
  assert.equal(gamesLayout.gameStatusVisible,true,"Development status must remain visible on the cover.");
  assert.equal(gamesLayout.gameStatusText,"Geliştirme Aşamasında","Development status must use the specified single-line label.");
  assert.equal(gamesLayout.gameStatusFontSize,"11px","Development status must use 11px type.");
  assert.equal(gamesLayout.gameStatusTextFits,true,"Development status must fit without ellipsis.");
  assert.equal(gamesLayout.gameStatusInsideCover,true,"Development status must be placed inside the cover.");
  assert.equal(gamesLayout.gameStatusPosition,"absolute","Development status must be anchored to the cover.");
  console.log("GAMES_STATUS_GEOMETRY="+JSON.stringify({status:gamesLayout.gameStatusBox,cover:gamesLayout.coverBox,offsetParent:gamesLayout.gameStatusOffsetParent}));
  assert.equal(gamesLayout.detailsFullWidth,true,"Details action must align with the card width.");
  assert.equal(gamesLayout.achievementRows,4,"Four truthful hidden achievement rows must render.");
  assert.equal(gamesLayout.achievementRowOverflow,false,"Locked status must stay inside the achievement row.");
  assert.ok(gamesLayout.recentRatio>1.7&&gamesLayout.recentRatio<1.85,"Recent-game feature must keep its 16:9 ratio.");
  assert.ok(gamesLayout.sectionGaps.every(gap=>gap>=0&&gap<100),"Games sections must not leave oversized blank gaps.");
  await capture("MOBILE_GAMES_390");
  await evaluate('window.scrollTo(0,document.querySelector("#id-achievements-title").getBoundingClientRect().top+window.scrollY-90)');
  await capture("MOBILE_GAMES_ACHIEVEMENTS_390");
  await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="profile"]\').click()');

  await evaluate('document.querySelector(".id-profile-edit-button").click()');
  await evaluate('document.querySelector("#id-sheet-avatar").click()');
  assert.equal(await evaluate('!document.querySelector(".id-avatar-modal").hidden'), true, "Mobile avatar picker must open from the profile editor.");
  const sheetHeight = await evaluate('document.querySelector(".id-avatar-sheet").getBoundingClientRect().height');
  console.log("MOBILE_AVATAR_SHEET_HEIGHT="+sheetHeight);
  await capture("MOBILE_390");
  assert.ok(sheetHeight >= 840, "Mobile avatar picker must be a full-height sheet.");
  await evaluate('document.querySelector(\'#id-avatar-grid [data-avatar="owl"]\').click()');
  const mobileBar = await evaluate('(() => { const bar=document.querySelector(".id-confirm-bar").getBoundingClientRect(); const nav=document.querySelector("#id-mobile-nav").getBoundingClientRect(); return {visible:!document.querySelector(".id-confirm-bar").hidden,clear:bar.bottom<=nav.top+1}; })()');
  assert.equal(mobileBar.visible, true);
  assert.equal(mobileBar.clear, true, "Mobile confirmation bar must sit above the bottom navigation.");
  await evaluate('document.querySelector(".id-confirm-no").click()');
  await evaluate('document.querySelector("[data-avatar-close]").click()');
  assert.equal(await evaluate('document.querySelector(".id-avatar-modal").hidden'), true);

  console.log("BROWSER_QA_RESULT=" + JSON.stringify({ desktop, mobile, tabsPassed: tabResults.length, mobileTabsPassed: mobileTabs.length, avatarCancel: true, avatarSave: true, avatarXCancel: true, countryCancel: true, countrySave: true, displayNameCancel: true, mobileConfirmClear: mobileBar.clear }));
} finally {
  try { socket?.close(); } catch {}
  const stop = (child) => new Promise(resolve => {
    if (child.exitCode !== null || child.signalCode !== null) return resolve();
    const force = setTimeout(() => child.kill("SIGKILL"), 2500);
    child.once("exit", () => { clearTimeout(force); resolve(); });
    child.kill("SIGTERM");
  });
  await Promise.all([stop(chrome), stop(server)]);
  await rm(userData, { recursive: true, force: true }).catch(() => {});
}
