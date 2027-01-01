import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const read=path=>readFile(resolve(root,path),"utf8");
test("Games tab follows the approved section order and contains one heading",async()=>{
 const html=await read("site/account/index.html"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"'));
 const ids=["id-games-featured","id-games-library","id-games-achievements","id-games-info","id-games-roadmap","id-games-social"];let last=-1;
 for(const id of ids){const next=games.indexOf(id);assert.ok(next>last,"Missing/out-of-order "+id);last=next;}
 assert.equal((html.match(/id="games-section"/g)||[]).length,1);assert.match(games,/id="id-games-heading-title"/);assert.match(games,/id-game-search-input/);
 for(const filter of ["all","pc","android","soon"])assert.match(games,new RegExp('data-game-filter="'+filter+'"'));
});
test("Featured and library cards use truthful Kokvara data and clear concept placeholders",async()=>{
 const html=await read("site/account/index.html"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"'));
 for(const value of ["KOKVARA OATH","Göktürk destanı","Geliştirme Aşamasında","PC · Android","Yeni oyun yakında","Konsept görseller, oyun içi görüntü değil."])assert.ok(games.includes(value));
 assert.match(games,/id-library-cover-art/);assert.match(games,/id-library-wordmark/);assert.doesNotMatch(games,/id-library-cover-mark|>KO</);assert.doesNotMatch(games,/id-game-card-actions|figcaption|Konsept görsel</);
 assert.equal((games.match(/class="id-screenshot-art/g)||[]).length,3);
 assert.match(games,/Konsept görseller, oyun içi görüntü değil\./);assert.doesNotMatch(games,/figcaption|Konsept görsel</);
});
test("Library metrics are unboxed and arranged as two rows of four",async()=>{
 const html=await read("site/account/index.html"),css=await read("site/assets/ochre-id-aaa.css"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"'));
 for(const id of ["count","time","achievements","last","wishlist","cloud","screenshots","friends"])assert.match(games,new RegExp('id="id-games-stat-'+id+'"'));
 assert.match(css,/id-games-stats\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);assert.match(css,/id-games-stats strong\{[^}]*font-size:18px/);assert.match(css,/id-games-stats span\{[^}]*font-size:11px/);assert.match(games,/>Görüntü<\/span>/);assert.match(css,/id-games-stats span\{[^}]*white-space:nowrap/);
});
test("Achievements show four circular locks and rarity legend, not repeated visible rows",async()=>{
 const html=await read("site/account/index.html"),js=await read("site/assets/ochre-id-redesign.js"),css=await read("site/assets/ochre-id-aaa.css");
 assert.match(html,/id-achievement-orbs/);for(const rarity of ["Efsanevi","Nadir","Yaygın"])assert.ok(html.includes(rarity));
 assert.match(js,/function renderAchievementOrbs\(earned,total\)/);assert.match(js,/id-achievement-orb/);assert.match(css,/id-achievement-orb\{[^}]*width:52px;height:52px/);assert.match(css,/achievement-list\{display:none!important\}/);
});
test("Game information, gallery and roadmap have the required facts and honest states",async()=>{
 const html=await read("site/account/index.html"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"'));
 for(const value of ["Ochre Foundry","Aksiyon RPG","Türkçe","Duyurulacak","Prototip","Kapalı Test","Açık Beta","Çıkış"])assert.ok(games.includes(value));
 assert.equal((games.match(/class="planned"/g)||[]).length,2);assert.match(games,/class="complete"/);assert.match(games,/class="current"/);assert.doesNotMatch(games,/Geliştirme Günlüğü/);
});
test("Social, cloud and activity views read existing account sources",async()=>{
 const html=await read("site/account/index.html"),js=await read("site/assets/ochre-id-redesign.js"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"'));
 for(const value of ["id-social-avatar-rail","Arkadaşlarını davet et","Bulut kayıtları oyun çıkışında aktif olacak","id-event-list"])assert.ok(games.includes(value));
 assert.match(js,/friendRows\(\)/);assert.match(js,/saveRows\(\)/);assert.match(js,/rows\(\)/);assert.match(js,/id-social-avatar-empty/);assert.match(js,/id-social-avatar-invite/);assert.match(js,/Henüz oyun etkinliği yok\./);
});
test("Games CSS is scoped and supports mobile overflow containment and horizontal gallery scrolling",async()=>{
 const css=await read("site/assets/ochre-id-aaa.css"),start=css.lastIndexOf("/* 2027-01-01 Games tab rebuild"),games=css.slice(start);
 assert.ok(start>=0);assert.match(games,/#games-panel #games-section/);assert.match(games,/aspect-ratio:16\/9/);assert.match(games,/aspect-ratio:4\/3/);assert.match(games,/overflow-x:auto/);assert.match(games,/@media\(max-width:560px\)/);assert.doesNotMatch(games,/body\.of-account-page\s*\{/);
});
test("Search and platform filters remain wired without observing self-generated descendants",async()=>{
 const js=await read("site/assets/ochre-id-redesign.js");
 assert.match(js,/search\?\.addEventListener\("input",syncGamesView\)/);assert.match(js,/match=selected===/);assert.match(js,/syncRecentShelf\(\)/);
 assert.match(js,/new MutationObserver\(\(\)=>\{syncGamesView\(\);syncRecentShelf\(\);\}\)\.observe\(gameList,\{childList:true\}\)/);assert.doesNotMatch(js,/observe\(gameList,\{childList:true,subtree:true\}\)/);
});
test("Cache busting changes only the account presentation assets while other tab sections remain",async()=>{
 const html=await read("site/account/index.html");
 assert.match(html,/ochre-id-redesign\.js\?v=20270101-games-final-3/);assert.match(html,/ochre-id-aaa\.css\?v=20270101-games-final-3/);
 assert.match(html,/id="security-section"/);assert.match(html,/id="friends-section"/);assert.match(html,/id="cloud-section"/);
});
test("Final Games polish overrides parent gutters, mobile type and oversized header controls",async()=>{
 const html=await read("site/account/index.html"),css=await read("site/assets/ochre-id-aaa.css"),games=html.slice(html.indexOf('id="games-section"'),html.indexOf('id="connections-section"')),final=css.slice(css.lastIndexOf("/* 2027-01-01 Games tab — cascade and 390px final correction. */"));
 assert.match(html,/ochre-id-aaa\.css\?v=20270101-games-final-4/);
 assert.doesNotMatch(games,/id-game-card-actions|id-library-cover-mark|>KO</);
 assert.match(games,/id-library-cover-art/);assert.match(games,/id-library-wordmark/);
 assert.match(games,/>Görüntü<\/span>/);assert.match(games,/Konsept görseller, oyun içi görüntü değil\./);
 assert.doesNotMatch(games,/figcaption|<span>Konsept görsel<\/span>/);
 assert.match(final,/\.id-tab-content:has\(#games-panel\.is-active\)[^}]*padding:18px 0 110px!important/);
 assert.match(final,/\.id-games-info[^}]*font-family:system-ui/);
 assert.match(final,/\.id-game-search\{height:40px!important/);
 assert.match(final,/\.id-game-filters button\{height:32px!important;min-height:32px!important/);
 assert.match(final,/\.id-feature-action-group>\*[^}]*height:36px!important/);
 assert.match(final,/\.id-games-stats span\{[^}]*white-space:nowrap!important/);
 assert.match(final,/\.of-global-actions>:is\(\.of-theme-toggle,\.of-account-link,\.menu-toggle\)[^}]*flex:0 0 40px/);assert.match(final,/padding-bottom:calc\(110px \+ 64px \+ env\(safe-area-inset-bottom\)\)/);assert.match(final,/\.id-games-social\{margin:0!important;padding:0!important;border:0!important\}/);assert.match(await read("site/assets/ochre-id-redesign.js"),/id-social-avatar-invite","\+"/);
});
