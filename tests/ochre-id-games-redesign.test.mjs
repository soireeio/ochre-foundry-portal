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
 assert.match(core,/title:.*Kokvara Oath/);
 assert.match(core,/platforms:\s*\[["']pc["'],\s*["']android["']\]/);
 assert.match(core,/Geliştirme Aşamasında/);
 assert.match(core,/renderGames\(\[\],\s*\[\]\)/);
});

test("Games achievements always render four rows and default to 0/4",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const core=await read("site/assets/ochre-id.js");
 const html=await read("site/account/index.html");
 assert.match(html,/id="id-achievements-count">0\/4</);
 assert.match(js,/String\(value\)\+"\/"+maximum/);
 assert.match(js,/createDefaultAchievementRows/);
 assert.match(js,/for\(let index=existing\+1;index<=4;index\+\+\)/);
 assert.match(js,/achievement-row locked/);
 assert.match(core,/catalogue\.slice\(0, 4\)\.forEach/);
 assert.match(core,/status\.textContent = !unlock \? copy\("Kilitli", "Locked"\) : "✓"/);
});

test("Games tab uses the supplied palette, dimensions and unboxed compact layout",async()=>{
 const css=await read("site/assets/ochre-id-aaa.css");
 for(const color of ["#101014","#18181C","#D9A441","#EDEDEF","#96969E"]) assert.ok(css.includes(color),"Missing "+color);
 assert.match(css,/id-game-search[^}]*height:44px/);
 assert.match(css,/id-recent-cover[^}]*aspect-ratio:16\/9/);
 assert.match(css,/id-game-cover[^}]*aspect-ratio:4\/3/);
 assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
 assert.match(css,/achievement-row\{[^}]*min-height:64px/);
 assert.match(css,/achievement-symbol\{[^}]*width:44px;height:44px/);
 assert.match(css,/game-state\.id-game-status\{display:block!important/);
});

test("Games view reads existing data and keeps unsupported metrics empty",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 const core=await read("site/assets/ochre-id.js");
 assert.match(js,/id-games-stat-time/);
 assert.match(js,/dataset\.available==="true"/);
 assert.match(js,/Henüz oturum kaydedilmedi/);
 assert.match(core,/Henüz oyun geçmişi yok\./);
 assert.match(core,/badge\.textContent = isUnlocked \? "✓" : ""/);
});

test("Account startup does not race Supabase and never leaves the loading skeleton after CDN failure",async()=>{
 const html=await read("site/account/index.html");
 const core=await read("site/assets/ochre-id.js");
 assert.match(html,/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2\.121\.0"><\/script>/);
 assert.doesNotMatch(html,/<script src="https:\/\/cdn\.jsdelivr\.net\/npm\/@supabase\/supabase-js@2\.121\.0" defer>/);
 assert.match(core,/typeof supabaseApi\?\.createClient !== "function"/);
 assert.match(core,/#of-account-skeleton/);
 assert.match(core,/Kimlik servisi yüklenemedi/);
 assert.match(core,/return;/);
});

test("Account boot has a watchdog and Supabase requests have a bounded timeout",async()=>{
 const html=await read("site/account/index.html");
 const core=await read("site/assets/ochre-id.js");
 assert.match(html,/window\.setTimeout\(\(\)=>/);
 assert.match(html,/ochre-id\.js\?v=20270101-account-boot-4/);
 assert.match(html,/12000/);
 assert.match(html,/of-account-ready/);
 assert.match(html,/of-account-skeleton/);
 assert.match(core,/const fetchWithTimeout =/);
 assert.match(core,/controller\.abort\(\)/);
 assert.match(core,/global: \{ fetch: fetchWithTimeout \}/);
});


test("Account startup never blocks HTML parsing on third-party scripts",async()=>{
 const html=await read("site/account/index.html");
 const core=await read("site/assets/ochre-id.js");
 assert.ok(!html.includes('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0"></script>'));
 assert.ok(html.includes('<script src="/assets/shared-layout.js?v=20270101-account-nonblocking-1" defer></script>'));
 assert.match(core, /\(async \(\) => \{/);
 assert.match(core, /loadSupabaseApi/);
 assert.match(core, /script\.async = true/);
 assert.match(core, /supabase_cdn_timeout/);
 assert.match(core, /supabase_cdn_unavailable/);
});
