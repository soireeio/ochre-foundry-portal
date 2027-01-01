import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=path=>readFile(resolve(root,path),"utf8");

test("Games tab contains one heading and no legacy purchase-license section",async()=>{
 const html=await read("site/account/index.html");
 const start=html.indexOf('id="games-section"'),end=html.indexOf('id="connections-section"',start);
 const games=html.slice(start,end);
 for(const id of ["id-games-count","id-games-stat-count","id-games-stat-time","id-games-stat-achievements","id-games-stat-last","id-game-search-input","id-recent-track","games-list","id-achievements-count","achievements-list","activity-list"]) assert.ok(games.includes('id="'+id+'"'),"Missing "+id);
 assert.ok(games.indexOf("id-recent-shelf")<games.indexOf("id-library-title"));
 assert.ok(games.indexOf("id-library-title")<games.indexOf("id-achievements-title"));
 assert.ok(games.indexOf("id-achievements-title")<games.indexOf("id-history-title"));
 assert.doesNotMatch(games,/04 \/ OCHRE PLAY|Oyun kütüphanen\./);
 assert.doesNotMatch(html,/id="purchases-section"|id="licenses-list"|Satın aldığın oyunlar\.|Lisanslar yükleniyor/);
});

test("Games DOM has unique IDs and no duplicate legacy history containers",async()=>{
 const html=await read("site/account/index.html");
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
 assert.equal(ids.length,new Set(ids).size,"Every account DOM id must be unique");
 assert.doesNotMatch(html,/id="achievements-section"|id="history-section"/);
 assert.equal((html.match(/id="activity-list"/g)||[]).length,1);
});
 
test("Games panel removes its generated duplicate title and labels the actual Games heading",async()=>{
 const html=await read("site/account/index.html");
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(html,/id="id-games-heading-title"/);
 assert.match(js,/games\.querySelector\("\.id-panel-heading"\)\?\.remove\(\)/);
 assert.match(js,/games\.setAttribute\("aria-labelledby","id-games-heading-title"\)/);
});

test("Kokvara Oath remains visible when the catalog is empty or unavailable",async()=>{
 const core=await read("site/assets/ochre-id.js");
 const html=await read("site/account/index.html");
 assert.match(html,/<h4>Kokvara Oath<\/h4>/);
 assert.match(html,/PC · Android/);
 assert.match(html,/Geliştirme Aşamasında/);
 assert.doesNotMatch(html,/Oyunlar yükleniyor/);
 assert.match(core,/title: "Kokvara Oath"/);
 assert.match(core,/platforms: \["pc", "android"\]/);
 assert.match(core,/status: "in_development"/);
 assert.match(core,/const catalogueGames = games\.length \? games :/);
});

test("Games achievements always render four rows and default to 0/4",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const core=await read("site/assets/ochre-id.js");
 const html=await read("site/account/index.html");
 assert.match(html,/id="id-achievements-count">0\/4</);
 assert.match(js,/achCount\.textContent=String\(value\)\+"\/"\+maximum/);
 assert.match(js,/createDefaultAchievementRows/);
 assert.match(js,/for\(let index=existing\+1;index<=4;index\+\+\)/);
 assert.match(js,/Gizli Başarım/);
 assert.match(js,/Kokvara Oath ile açılacak\./);
 assert.doesNotMatch(js,/Başarım \+index|Başarım kataloğu henüz yüklenmedi/);
 assert.match(core,/for \(let index = 0; index < 4; index \+= 1\)/);
 assert.match(core,/Gizli Başarım/);
 assert.match(core,/Kokvara Oath ile açılacak\./);
});

test("Games tab uses the supplied palette, dimensions and unboxed compact layout",async()=>{
 const css=await read("site/assets/ochre-id-aaa.css");
 for(const color of ["#101014","#18181C","#D9A441","#EDEDEF","#96969E"]) assert.ok(css.includes(color),"Missing "+color);
 assert.match(css,/id-game-search[^}]*height:44px/);
 assert.match(css,/id-recent-cover[^}]*aspect-ratio:16\/9/);
 assert.match(css,/id-game-cover[^}]*aspect-ratio:4\/3/);
 assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/achievement-row\{[^}]*min-height:56px/);
 assert.match(css,/achievement-symbol\{[^}]*width:40px;height:40px;flex:0 0 40px/);
 assert.match(css,/achievement-status\{display:block;flex:none/);
 assert.match(css,/id-game-filters/);
 assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/game-state\.id-game-status\{display:block!important/);
});

test("Games view reads existing data and keeps unsupported metrics empty",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const core=await read("site/assets/ochre-id.js");
 assert.match(js,/id-games-stat-time/);
 assert.match(js,/dataset\.available==="true"/);
 assert.match(js,/\|\|"Kokvara Oath"/);
 assert.match(core,/Henüz oyun oturumu kaydedilmedi\./);
 assert.match(core,/badge\.textContent = isUnlocked \? "✦" : "·"/);
});

test("Games cards use compact cover overlays and filter chips",async()=>{
 const html=await read("site/account/index.html");
 const js=await read("site/assets/ochre-id-redesign.js");
 const css=await read("site/assets/ochre-id-aaa.css");
 assert.match(html,/data-game-filter="all"/);
 assert.match(html,/data-game-filter="pc"/);
 assert.match(html,/data-game-filter="android"/);
 assert.match(html,/data-game-filter="soon"/);
 assert.match(js,/data-game-filter/);
 assert.match(js,/id-gamepad-icon/);
 assert.match(js,/platformMatch/);
 assert.match(css,/aspect-ratio:4\/3/);
 assert.match(css,/border-radius:16px;background:linear-gradient\(135deg,#20232A 0%,#3A2E18 100%\)/);
 assert.match(css,/\.game-card h4[^}]*white-space:nowrap/);
});
test("Empty recent shelf renders the Kokvara Oath 16:9 feature card",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const css=await read("site/assets/ochre-id-aaa.css");
 assert.match(js,/const title=row\?\.querySelector\("strong"\)\?\.textContent\?\.trim\(\)\|\|"Kokvara Oath"/);
 assert.match(js,/:"Yakında"/);
 assert.match(js,/id-recent-gamepad/);
 assert.match(css,/aspect-ratio:16\/9/);
 assert.match(css,/id-recent-overlay/);
});
test("Account header uses the small round avatar and no default star avatar",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const css=await read("site/assets/ochre-id-aaa.css");
 assert.match(js,/safeGet\("ochre-id-avatar","fox"\)/);
 assert.match(css,/\.of-account-link \.of-account-symbol[^}]*border-radius:50%/);
 assert.match(css,/\.of-account-link \.of-account-label\{display:none!important\}/);
});

test("Account boot handles missing Supabase and bounds session and passport loading",async()=>{
 const html=await read("site/account/index.html");
 const core=await read("site/assets/ochre-id.js");
 assert.doesNotMatch(html,/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js/);
 assert.match(core,/async function loadSupabaseApi\(\)/);
 assert.match(core,/\(async \(\) => \{/);
 assert.match(core,/script\.async = true/);
 assert.match(core,/supabase_cdn_timeout/);
 assert.match(core,/document\.dispatchEvent\(new Event\("ochre-account-ready"\)\)/);
 assert.match(core,/withAccountTimeout/);
 assert.match(core,/account_startup_timeout/);
 assert.match(core,/withAccountTimeout\(client\.auth\.getSession\(\), 10000, "account_startup_timeout"\)\.then\([\s\S]*?\.catch\(\(error\) =>/);
 assert.match(core,/passport_load_timeout/);
 assert.match(core,/if \(!list\) return;/);
 assert.match(core,/finishAccountLoading\(\)/);
});


test("Account HTML has a module-independent startup recovery path",async()=>{
 const html=await read("site/account/index.html");
 assert.match(html,/ochre-account-ready/);
 assert.match(html,/setTimeout\(\(\) => \{/);
 assert.match(html,/}, 30000\)/);
 assert.match(html,/of-account-boot-error/);
 assert.match(html,/Hesap başlatılamadı/);
});


test("Account form is visible immediately without waiting for JavaScript startup",async()=>{
 const html=await read("site/account/index.html");
 const qa=await read("tests/ochre-id-browser-qa.mjs");
 const main=html.match(/<main class="account-layout"[^>]*>/)?.[0] || "";
 const skeleton=html.match(/<div class="of-account-skeleton"[^>]*>/)?.[0] || "";
 const auth=html.match(/<section class="account-card" id="auth-panel"[^>]*>/)?.[0] || "";
 assert.match(main,/aria-busy="false"/);
 assert.match(skeleton,/\bhidden\b/);
 assert.doesNotMatch(auth,/\bhidden\b/);
 assert.match(qa,/Page\.domContentEventFired/);
 assert.match(qa,/ACCOUNT_FIRST_PAINT=/);
});


test("Supabase CDN loading starts only after the document load event",async()=>{
 const core=await read("site/assets/ochre-id.js");
 assert.match(core,/function waitForDocumentLoad\(\)/);
 assert.match(core,/await waitForDocumentLoad\(\);[\s\S]*?script\.src = "https:\/\/cdn\.jsdelivr\.net/);
});
test("Shared layout reconciles stale mobile scroll locks on page restore",async()=>{
 const shared=await read("site/assets/shared-layout.js");
 assert.match(shared,/function reconcileScrollLocks\(\)/);
 assert.match(shared,/window\.addEventListener\("pageshow",reconcileScrollLocks\)/);
 assert.match(shared,/if\(!settingsOpen\)\{document\.body\.style\.position=""/);
});


test("Games view observer ignores mutations made inside rendered game cards",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(js,/new MutationObserver\(\(\)=>\{syncGamesView\(\);syncRecentShelf\(\);\}\)\.observe\(gameList,\{childList:true\}\)/);
 assert.doesNotMatch(js,/observe\(gameList,\{childList:true,subtree:true\}\)/);
});

test("Profile showcase reads game activity from the account DOM, not window.history",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(js,/const achievementSource=gameSec\?\.querySelector\("#achievements-list"\);/);
 assert.match(js,/const activitySource=activityList;/);
 assert.match(js,/identityCopy\?\.append\(idRow\)/);
 assert.doesNotMatch(js,/const activitySource=history\?\.querySelector/);
 assert.match(js,/const mobile=make\("nav","id-mobile-nav"\)/);
 assert.match(js,/function onPassport\(\)\{mobile\.hidden=passport\.hidden/);
});

test("Profile showcase leaves unavailable player metrics as dashes",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(js,/source\?\.dataset\.available==="true"/);
 assert.match(js,/value\.id="id-profile-stat-"\+key/);
 assert.match(js,/item\.value\.textContent=available\?/);
});

test("Desktop profile tab expands to the full AAA content width",async()=>{
 const css=await read("site/assets/ochre-id-aaa.css");
 assert.match(css,/\.of-account-page #passport-panel \.id-tab-content\{width:100%;max-width:none;\}/);
 assert.match(css,/\.of-account-page #passport-panel \.id-tab-panel\{width:100%;max-width:none;\}/);
 assert.match(css,/\.of-account-page #profile-panel\{width:min\(100%,1040px\);max-width:1040px;margin:0 auto;/);
});

test("Profile identity retains the country summary after the name row is assembled",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(js,/identityCopy\.replaceChildren\(nameRow,usernameNode,countryNode\)/);
});
