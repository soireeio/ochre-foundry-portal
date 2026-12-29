import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"../..");
const read=(path)=>readFileSync(resolve(root,path),"utf8");
test("game catalogue provides bilingual game content and preview media",()=>{
 const games=JSON.parse(read("site/data/games.json"));
 assert.equal(games.length,1);
 const game=games[0];
 for(const field of ["name","description","genre","tagline","statusLabel"])assert.ok(game[field]?.tr&&game[field]?.en,field+" must be bilingual");
 assert.ok(game.features.length>=1&&game.features.every(x=>x.tr&&x.en));
 assert.ok(game.detailSections.length>=1&&game.detailSections.every(x=>x.title.tr&&x.title.en&&x.body.tr&&x.body.en));
 assert.ok(game.media.length>=1&&game.media.every(x=>x.image&&x.alt.tr&&x.alt.en));
});
test("the root application exposes the four sections and shared detail sheet",()=>{
 const html=read("site/index.html");
 for(const id of ["ev","oyunlar","on-izlemeler","profil"])assert.match(html,new RegExp('data-section="'+id+'"'));
 assert.match(html,/id="game-sheet"/);
 assert.match(html,/id="sheet-close"/);
 assert.match(html,/ochre-app\.js/);
});
test("game detail supports deep links, browser back, shared-element motion and swipe close",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.match(js,/route\(section,id\)/);
 assert.match(js,/addEventListener\("popstate"/);\n assert.match(js,/addEventListener\("hashchange"/);
 assert.match(js,/duration:450/);
 assert.match(js,/history\.back\(\)/);
 assert.match(js,/delta>110/);
 assert.match(js,/document\.body\.style\.position="fixed"/);
 assert.match(js,/window\.scrollTo\(0,state\.scrollY\)/);\n assert.match(read("site/assets/ochre-app.css"),/\.sheet-grab-area\\{[^}]*touch-action:none/);
});
test("legacy Kokvara routes converge on one in-app detail and shared layout remains",()=>{
 const redirects=read("site/_redirects");
 for(const route of ["/games/kokvara-oath/","/games/kokvara-oath/world/","/games/kokvara-oath/characters/","/games/kokvara-oath/mythology/","/games/kokvara-oath/download/"])assert.match(redirects,new RegExp(route.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\s+/#oyunlar/kokvara-oath\\s+301!"));
 assert.match(read("site/assets/shared-layout.js"),/on-izlemeler/);
 assert.match(read("site/account/index.html"),/shared-layout\.js/);
});
