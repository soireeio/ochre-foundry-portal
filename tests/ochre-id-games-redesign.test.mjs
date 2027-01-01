import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=path=>readFile(resolve(root,path),"utf8");

test("Games tab follows the requested section order and removes repeated headings",async()=>{
 const html=await read("site/account/index.html");
 const start=html.indexOf('id="games-section"'),end=html.indexOf('id="connections-section"',start);
 const games=html.slice(start,end);
 for(const id of ["id-games-count","id-games-stat-count","id-games-stat-time","id-games-stat-achievements","id-games-stat-last","id-game-search-input","id-recent-track","games-list","id-achievements-count","achievements-list","activity-list"]) assert.ok(games.includes('id="'+id+'"'),"Missing "+id);
 assert.ok(games.indexOf("id-recent-shelf")<games.indexOf("id-library-title"));
 assert.ok(games.indexOf("id-library-title")<games.indexOf("id-achievements-title"));
 assert.ok(games.indexOf("id-achievements-title")<games.indexOf("id-history-title"));
 assert.doesNotMatch(games,/04 \/ OCHRE PLAY|Oyun kütüphanen\./);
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
