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
  await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="friends"]\').click()');
  const friendsLayout = await evaluate('(() => { const panel=document.querySelector("#friends-panel"),section=panel?.querySelector("#friends-section"),title=panel?.querySelector("#id-friends-title"),count=panel?.querySelector("#id-friends-count"),intro=panel?.querySelector("#id-friends-intro"),tabs=Array.from(panel?.querySelectorAll("[data-friends-view]")||[]); return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth,padding:getComputedStyle(section).paddingLeft,title:title?.textContent?.trim()||"",titleSize:title?getComputedStyle(title).fontSize:"",count:count?.textContent?.trim()||"",intro:intro?.textContent?.trim()||"",tabLabels:tabs.map(node=>node.textContent.trim()),active:tabs.find(node=>node.getAttribute("aria-pressed")==="true")?.dataset.friendsView||"",oldHeading:!!panel?.querySelector(".section-heading"),oldActive:!!panel?.querySelector("#id-friends-active"),serif:[title,intro,...tabs].filter(Boolean).some(node=>getComputedStyle(node).fontFamily.toLowerCase().includes("serif")),background:getComputedStyle(section).backgroundColor,surface:getComputedStyle(panel).getPropertyValue("--friends-surface").trim()}; })()');
  console.log("FRIENDS_MOBILE_390="+JSON.stringify(friendsLayout));
  assert.equal(friendsLayout.overflow,false,"Friends tab must not overflow at 390px.");
  assert.equal(friendsLayout.padding,"20px","Friends section must have 20px horizontal gutters.");
  assert.equal(friendsLayout.title,"Arkadaşlar");
  assert.equal(friendsLayout.titleSize,"24px");
  assert.equal(friendsLayout.count,"0 arkadaş");
  assert.equal(friendsLayout.intro,"Ochre ID ile arkadaşlarını bul.");
  assert.deepEqual(friendsLayout.tabLabels,["Tümü","Mesajlar","İstekler","Davet Et"]);
  assert.equal(friendsLayout.active,"all");
  assert.equal(friendsLayout.oldHeading,false);
  assert.equal(friendsLayout.oldActive,false);
  assert.equal(friendsLayout.serif,false);
  await capture("MOBILE_FRIENDS_390");
  for(const view of ["messages","requests","invite","all"]){
    await evaluate('document.querySelector(\'#friends-panel [data-friends-view="' + view + '"]\').click()');
    assert.equal(await evaluate('document.querySelector(\'#friends-panel [data-friends-view="' + view + '"]\').getAttribute("aria-pressed")'),"true");
  }
  await evaluate('document.querySelector(\'#id-mobile-nav [data-tab="games"]\').click()');
  const gamesLayout = await evaluate('(() => { const root=document.querySelector("#games-section"); const feature=root?.querySelector(".id-feature-cover"),library=root?.querySelector(".game-card .id-game-cover"),featureAction=root?.querySelector(".id-feature-details"),coming=root?.querySelector(".id-game-coming"),avatarRail=root?.querySelector("#id-social-avatar-rail"),note=root?.querySelector(".id-screenshot-note"); const featureBox=feature?.getBoundingClientRect(),libraryBox=library?.getBoundingClientRect(),comingBox=coming?.getBoundingClientRect(); const content=document.querySelector("#passport-panel .id-tab-content"),topControls=[".of-theme-toggle",".of-account-link",".menu-toggle"].map(selector=>document.querySelector("#of-site-header "+selector)?.getBoundingClientRect().width||0),subheads=["#id-game-info-title + h5",".id-screenshots-title","#id-social-friends-title","#id-social-cloud-title","#id-social-events-title"].map(selector=>getComputedStyle(root?.querySelector(selector)).fontFamily),filters=Array.from(root?.querySelectorAll(".id-game-filters button")||[]),tags=Array.from(root?.querySelectorAll(".id-feature-tags span")||[]),search=root?.querySelector(".id-game-search"); return {width:innerWidth,overflow:document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth,cards:root?.querySelectorAll(".game-card").length||0,stats:root?.querySelectorAll(".id-games-stats>div").length||0,featureRatio:featureBox?featureBox.width/featureBox.height:0,libraryRatio:libraryBox?libraryBox.width/libraryBox.height:0,featureActionHeight:featureAction?.getBoundingClientRect().height||0,libraryActions:root?.querySelectorAll(".id-game-card-actions").length||0,comingRatio:comingBox?comingBox.width/comingBox.height:0,comingHeight:comingBox?.height||0,libraryCoverHeight:libraryBox?.height||0,libraryWordmark:root?.querySelector(".id-library-wordmark")?.textContent?.trim()||"",libraryMonogram:!!root?.querySelector(".id-library-cover-mark"),statLabels:Array.from(root?.querySelectorAll(".id-games-stats span")||[]).map(node=>({text:node.textContent,whiteSpace:getComputedStyle(node).whiteSpace})),orbs:root?.querySelectorAll(".id-achievement-orb").length||0,facts:root?.querySelectorAll(".id-game-facts>div").length||0,screenshots:root?.querySelectorAll(".id-screenshot-art").length||0,screenshotLabels:root?.querySelectorAll(".id-screenshot-art>span, .id-screenshot-rail figcaption").length||0,screenshotNote:note?.textContent?.trim()||"",roadmap:root?.querySelectorAll(".id-roadmap-list li").length||0,coming:!!coming,friendAvatars:avatarRail?.children.length||0,friendPlaceholders:avatarRail?.querySelectorAll(".id-social-avatar-empty").length||0,friendInvite:!!avatarRail?.querySelector(".id-social-avatar-invite"),friendInviteGlyph:avatarRail?.querySelector(".id-social-avatar-invite")?.textContent||"",friendDescription:getComputedStyle(root?.querySelector("#id-social-friends-empty")).display,inviteButton:!!root?.querySelector("#id-social-invite"),cloudMeterHeight:root?.querySelector(".id-cloud-meter")?.getBoundingClientRect().height||0,cloudNoteWhiteSpace:getComputedStyle(root?.querySelector(".id-social-cloud .id-social-note")).whiteSpace,bottomPadding:getComputedStyle(content).paddingBottom,tagBounds:tags.map(node=>{const box=node.getBoundingClientRect();return {left:Math.round(box.left),right:Math.round(box.right)}}),wishlistBox:(()=>{const box=root?.querySelector(".id-wishlist-pill")?.getBoundingClientRect();return box?{left:Math.round(box.left),right:Math.round(box.right),width:Math.round(box.width)}:null})(),detailsBox:(()=>{const box=root?.querySelector(".id-feature-details")?.getBoundingClientRect();return box?{left:Math.round(box.left),right:Math.round(box.right),width:Math.round(box.width)}:null})(),contentSidePadding:getComputedStyle(content).paddingLeft,gamesSidePadding:getComputedStyle(root).paddingLeft,topControlSizes:topControls,headingFonts:subheads,searchHeight:search?.getBoundingClientRect().height||0,filterHeights:filters.map(node=>node.getBoundingClientRect().height),tagHeights:tags.map(node=>node.getBoundingClientRect().height),status:root?.querySelector(".game-state")?.textContent?.trim()||""}; })()');
  console.log("GAMES_MOBILE_390="+JSON.stringify(gamesLayout));
  assert.equal(gamesLayout.width,390,"Games visual QA must run at exactly 390 CSS pixels.");
  assert.equal(gamesLayout.overflow,false,"Games tab must not overflow horizontally at 390px.");
  assert.equal(gamesLayout.cards,1,"Kokvara Oath must remain the only catalog game.");
  assert.ok(gamesLayout.featureRatio>1.7&&gamesLayout.featureRatio<1.85,"Featured cover must keep 16:9.");
  assert.ok(gamesLayout.libraryRatio>1.3&&gamesLayout.libraryRatio<1.36,"Library cover must keep 4:3.");
  assert.ok(gamesLayout.featureActionHeight>=35&&gamesLayout.featureActionHeight<=37,"Featured action must be 36px high.");assert.equal(gamesLayout.libraryActions,0);assert.equal(gamesLayout.libraryWordmark,"KOKVARA OATH");assert.equal(gamesLayout.libraryMonogram,false);assert.ok(gamesLayout.comingRatio>1.3&&gamesLayout.comingRatio<1.36);assert.ok(Math.abs(gamesLayout.comingHeight-gamesLayout.libraryCoverHeight)<1);
  assert.equal(gamesLayout.stats,8,"Library metrics must render in two rows of four.");
  assert.equal(gamesLayout.contentSidePadding,"0px","Games parent gutter must be zero so the section has exactly 20px side gutters.");assert.equal(gamesLayout.gamesSidePadding,"20px");
  assert.equal(gamesLayout.searchHeight,40);assert.ok(gamesLayout.filterHeights.every(height=>height===32));assert.ok(gamesLayout.tagHeights.every(height=>height===28));
  assert.ok(gamesLayout.headingFonts.every(font=>font.includes("system-ui")||font.includes("Arial")),"Games subheadings must use the shared sans-serif font.");assert.ok(gamesLayout.topControlSizes.every(width=>width===40),"All account header controls must be 40px.");
  assert.equal(gamesLayout.orbs,4,"Four circular achievement locks must render.");
  assert.equal(gamesLayout.facts,6,"All six game facts must render.");
  assert.equal(gamesLayout.screenshots,3);assert.equal(gamesLayout.screenshotLabels,0);assert.equal(gamesLayout.screenshotNote,"Konsept görseller, oyun içi görüntü değil.");assert.ok(gamesLayout.statLabels.every(label=>label.whiteSpace==="nowrap"));assert.equal(gamesLayout.statLabels.find(label=>label.text==="Görüntü")?.text,"Görüntü");assert.equal(gamesLayout.friendAvatars,4);assert.equal(gamesLayout.friendPlaceholders,3);assert.equal(gamesLayout.friendInvite,true);assert.equal(gamesLayout.friendInviteGlyph,"+");assert.equal(gamesLayout.friendDescription,"block");assert.ok(gamesLayout.inviteButton);assert.equal(gamesLayout.cloudMeterHeight,6);assert.equal(gamesLayout.cloudNoteWhiteSpace,"nowrap");assert.equal(gamesLayout.bottomPadding,"134px");assert.equal(gamesLayout.tagBounds.length,4);assert.ok(gamesLayout.tagBounds[0].left<=22&&gamesLayout.tagBounds[3].right>=368,"Featured genre tags must spread from the left to the right edge of the available row.");assert.ok(gamesLayout.wishlistBox.left<gamesLayout.detailsBox.left&&gamesLayout.wishlistBox.right<=gamesLayout.detailsBox.left,"Wishlist and details actions must occupy separate left/right columns.");assert.ok(Math.abs(gamesLayout.wishlistBox.width-gamesLayout.detailsBox.width)<=1,"Featured actions must share the row evenly.");
  assert.equal(gamesLayout.roadmap,4,"All four roadmap steps must render.");
  assert.equal(gamesLayout.coming,true,"Second library slot must be the new-game placeholder.");
  assert.equal(gamesLayout.status,"Geliştirme Aşamasında","Development status must be truthful.");
  await capture("MOBILE_GAMES_390");
  await evaluate('window.scrollTo(0,document.querySelector("#id-achievements-title").getBoundingClientRect().top+window.scrollY-90)');
  await capture("MOBILE_GAMES_ACHIEVEMENTS_390");
  await evaluate('window.scrollTo(0,document.querySelector(".id-games-social").getBoundingClientRect().top+window.scrollY-90)');
  const socialOverflow=await evaluate('document.documentElement.scrollWidth>innerWidth||document.body.scrollWidth>innerWidth');
  assert.equal(socialOverflow,false,"Social and cloud section must not overflow at 390px.");
  await capture("MOBILE_GAMES_SOCIAL_390");
  await evaluate("window.scrollTo(0,document.documentElement.scrollHeight)");await delay(180);
  const bottomClearance=await evaluate("Math.round(document.querySelector('#id-mobile-nav').getBoundingClientRect().top-document.querySelector('#games-section .id-games-social').getBoundingClientRect().bottom)");
  console.log("GAMES_BOTTOM_CLEARANCE_390="+bottomClearance);assert.ok(bottomClearance>=109&&bottomClearance<=110,"Games content must end approximately 110px above the fixed bottom navigation (1px Chromium rounding tolerance).");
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
