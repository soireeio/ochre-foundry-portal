import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"../..");
const read=(path)=>readFileSync(resolve(root,path),"utf8");

test("game catalogue provides bilingual details, preview feed and download metadata",()=>{
 const games=JSON.parse(read("site/data/games.json"));
 assert.ok(games.length>=1);
 for(const game of games){
  for(const field of ["name","description","genre","tagline","statusLabel"])assert.ok(game[field]?.tr&&game[field]?.en,game.id+" "+field+" must be bilingual");
  assert.ok(game.features.length>=1&&game.features.every(x=>x.tr&&x.en));
  assert.ok(game.detailSections.length>=1&&game.detailSections.every(x=>x.title.tr&&x.title.en&&x.body.tr&&x.body.en));
  assert.ok(game.media.length>=1&&game.media.every(x=>x.image&&x.alt.tr&&x.alt.en&&x.caption.tr&&x.caption.en));
  assert.ok(game.previews?.length>=1,game.id+" must have preview feed entries");
  assert.ok(game.previews.every(x=>x.title?.tr&&x.title?.en&&x.description?.tr&&x.description?.en&&x.date?.tr&&x.date?.en&&Array.isArray(x.tags)&&x.tags.length));
  assert.ok("downloadUrl" in game);
 }
 assert.equal(games[0].id,"kokvara-oath","Kokvara Oath must be the first featured game");
});

test("announcements are a bilingual text-first feed",()=>{
 const announcements=JSON.parse(read("site/data/announcements.json"));
 assert.ok(announcements.length>=1);
 assert.ok(announcements.every(x=>x.date?.tr&&x.date?.en&&x.title?.tr&&x.title?.en&&x.body?.tr&&x.body?.en));
});

test("the app has exactly five requested sections and no games tab",()=>{
 const html=read("site/index.html");
 const sections=["ana-sayfa","on-izlemeler","duyurular","indir","profil"];
 for(const id of sections)assert.match(html,new RegExp('data-section="'+id+'"'));
 assert.equal((html.match(/class="tab-button/g)||[]).length,5);
 assert.doesNotMatch(html,/data-section="oyunlar"/);
 for(const id of ["announcements-feed","downloads-grid","preview-feed","home-featured"])assert.match(html,new RegExp('id="'+id+'"'));
 assert.match(html,/id="game-sheet"/);
 assert.match(html,/id="sheet-close"/);
 assert.match(html,/ochre-app\.js/);
});

test("detail routes use new sections and preserve old hash compatibility",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.match(js,/const route=\\(section,slug=null\\)/);
 assert.match(js,/on-izlemeler/);
 assert.match(js,/oyunlar/);
 assert.match(js,/addEventListener\\("popstate"/);
 assert.match(js,/addEventListener\\("hashchange"/);
 assert.match(js,/history\\.back\\(\\)/);
});

test("game detail preserves shared-element timing, 92dvh sheet and scroll lock",()=>{
 const js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css");
 assert.match(js,/duration:450/);
 assert.match(js,/delta>110/);
 assert.match(js,/document\\.body\\.style\\.position="fixed"/);
 assert.match(js,/window\\.scrollTo\\(0,state\\.scrollY\\)/);
 assert.match(css,/\\.game-sheet\\{[^}]*height:92dvh/);
 assert.match(css,/\\.sheet-grab-area\\{[^}]*touch-action:none/);
 assert.match(css,/sectionFade \\.2s/);
});

test("legacy Kokvara routes converge on the new in-app detail and shared layout remains",()=>{
 const redirects=read("site/_redirects");
 for(const route of ["/games/kokvara-oath/","/games/kokvara-oath/world/","/games/kokvara-oath/characters/","/games/kokvara-oath/mythology/","/games/kokvara-oath/download/"])assert.match(redirects,new RegExp(route+"\\\\s+/#on-izlemeler/kokvara-oath\\\\s+301!"));
 const layout=read("site/assets/shared-layout.js");
 assert.match(layout,/Duyurular/);
 assert.match(layout,/İndir/);
 assert.match(read("site/account/index.html"),/shared-layout\\.js/);
});
