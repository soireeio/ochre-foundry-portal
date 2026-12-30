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


test("announcements render as a searchable, categorized editorial feed",()=>{
 const html=read("site/index.html"),js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css");
 const announcements=JSON.parse(read("site/data/announcements.json"));
 assert.ok(html.includes('id="announcement-search"'));
 assert.ok(html.includes('data-announcement-filter="development"'));
 assert.ok(html.includes('id="announcement-count"'));
 assert.ok(js.includes("function renderAnnouncements()"));
 assert.ok(js.includes("ochre-news-default-change"));
 assert.ok(js.includes("announcement-card"));
 assert.ok(css.includes(".announcement-card.is-featured"));
 assert.ok(announcements.every(x=>x.publishedAt&&x.category&&x.title?.tr&&x.title?.en));
});
test("settings provide a compact single language selector and persistent news preferences",()=>{
 const layout=read("site/assets/shared-layout.js"),layoutCss=read("site/assets/shared-layout.css"),js=read("site/assets/ochre-app.js");
 for(const tab of ["general","appearance","accessibility","news","account"])assert.ok(layout.includes('data-settings-tab=\\\"'+tab+'\\\"'),tab+" settings tab missing");
 for(const page of ["general","appearance","accessibility","news","account"])assert.ok(layout.includes('data-settings-page=\\\"'+page+'\\\"'),page+" settings page missing");
 assert.ok(layout.includes("data-news-default"));
 assert.ok(layout.includes('localStorage.setItem("ochre-news-default"'));
 assert.ok(layout.includes("ochre-news-default-change"));
 assert.ok(layoutCss.includes(".of-news-preference-options"));
 assert.ok(layoutCss.includes("grid-template-columns:repeat(2,minmax(0,1fr))"));
 assert.ok(js.includes('const languageToggle=$("#language-toggle");if(languageToggle)'));
});

test("the app has exactly five requested sections and no games tab",()=>{
 const html=read("site/index.html");
 for(const id of ["ana-sayfa","on-izlemeler","duyurular","indir","profil"])assert.ok(html.includes('data-section="'+id+'"'));
 assert.equal((html.match(/class="tab-button/g)||[]).length,5);
 assert.ok(!html.includes('data-section="oyunlar"'));
 for(const id of ["announcements-feed","downloads-grid","preview-feed"])assert.ok(html.includes('id="'+id+'"'));
 assert.ok(html.includes("studio-journey")&&!html.includes('id="home-featured"'));
 assert.ok(html.includes('id="game-sheet"'));
 assert.ok(html.includes('id="sheet-close"'));
 assert.ok(html.includes("ochre-app.js"));
});

test("detail routes use new sections and preserve old hash compatibility",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.ok(js.includes('const route=(section,slug=null)'));
 assert.ok(js.includes('"on-izlemeler"'));
 assert.ok(js.includes('"oyunlar"'));
 assert.ok(js.includes('addEventListener("popstate"'));
 assert.ok(js.includes('addEventListener("hashchange"'));
 assert.ok(js.includes("history.back()"));
 assert.ok(js.includes("const sourceEntry=state.source?.dataset.entry"));
 assert.ok(js.includes('"preview:game:"+game.id'));
});

test("game detail preserves shared-element timing, 92dvh sheet and scroll lock",()=>{
 const js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css");
 assert.ok(js.includes("duration:450"));
 assert.ok(js.includes("delta>110"));
 assert.ok(js.includes('document.body.style.position="fixed"'));
 assert.ok(js.includes("window.scrollTo(0,state.scrollY)"));
 assert.ok(css.includes("height:92dvh"));
 assert.ok(css.includes("touch-action:none"));
 assert.ok(css.includes("sectionFade .2s"));
});

test("legacy Kokvara routes converge on the new in-app detail and shared layout remains",()=>{
 const redirects=read("site/_redirects");
 for(const route of ["/games/kokvara-oath/","/games/kokvara-oath/world/","/games/kokvara-oath/characters/","/games/kokvara-oath/mythology/","/games/kokvara-oath/download/"])assert.ok(redirects.split("\n").some(line=>line.startsWith(route+" ")&&line.includes("/#on-izlemeler/kokvara-oath")&&line.endsWith("301!")),route);
 const layout=read("site/assets/shared-layout.js");
 assert.ok(layout.includes("Geliştirme Günlüğü"));
 assert.ok(layout.includes("Dünyalar"));
 assert.ok(read("site/account/index.html").includes("shared-layout.js"));
});

test("preview cards are compact vertical cards with responsive five-tab navigation",()=>{
 const css=read("site/assets/ochre-app.css");
 assert.ok(css.includes(".preview-card{display:flex;flex-direction:column"));
 assert.ok(css.includes("width:min(100%,700px)"));
 assert.ok(css.includes("grid-template-columns:repeat(5,minmax(0,1fr))"));
 assert.ok(css.includes("-webkit-line-clamp:2"));
 assert.ok(css.includes(".app-section{min-height:0}"));
 assert.ok(css.includes("@media(prefers-reduced-motion:reduce)"));
});
test("preview heading, one-shot tilt-in and count-up honor reduced motion",()=>{
 const js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css");
 assert.ok(js.includes("function updatePreviewHeader()"));
 assert.ok(js.includes("function prepareTiltItems("));
 assert.ok(js.includes("Math.min(index,7)*80"));
 assert.ok(js.includes("duration=900"));
 assert.ok(js.includes("IntersectionObserver"));
 assert.ok(!js.includes('window.addEventListener("scroll",updatePreviewHeader'));
 assert.ok(css.includes("rotateX(18deg)"));
 assert.ok(css.includes(".section-heading.is-shrink-header{position:relative"));
 assert.ok(js.includes('window.matchMedia("(prefers-reduced-motion: reduce)")'));
});

test("global studio menu is separate from the five app tabs",()=>{
 const html=read("site/index.html"),nav=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css");
 for(const label of ["Stüdyo","Dünyalar","Geliştirme Günlüğü","Kurucu","İletişim"])assert.ok(nav.includes('"'+label+'"'),label+" global menu link missing");
 assert.ok(nav.includes('href="/account/"')||nav.includes('href=\"/account/\"'));
 assert.ok(nav.includes('const globalNavId="primary-nav"'));
 assert.ok(nav.includes('class="menu-toggle"'));
 assert.ok(!nav.includes("mobile-language-toggle"));
 assert.ok(nav.includes('anchor=founder')&&nav.includes('anchor=contact'));
 assert.ok(css.includes(".of-global-nav.is-open{display:flex}"));
 assert.ok(css.includes("position:fixed"));
 assert.ok(html.includes('id="of-site-header"'));
 assert.ok(read("site/assets/ochre-app.css").includes(".app-frame{min-height:calc(100vh - var(--header-height))}"));
 assert.ok(read("site/assets/ochre-app.css").includes(":root{--header-height:70px}"));
 assert.equal((html.match(/class="tab-button/g)||[]).length,5);
});
test("mobile navigation uses five equal liquid-glass tabs without wrapping",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css"),shared=read("site/assets/shared-layout.css");
 assert.equal((html.match(/class="tab-button/g)||[]).length,5);
 assert.ok(css.includes("grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:1fr"));
 assert.ok(css.includes("backdrop-filter:blur(26px) saturate(175%)"));
 assert.ok(css.includes("white-space:nowrap"));
 assert.ok(shared.includes("Liquid-glass shared header"));
 assert.ok(shared.includes("flex:0 0 40px;min-width:40px;width:40px"));
 assert.ok(css.includes("@keyframes portalSectionEnter"));
});
test("founder profile keeps logo left and founder information right on desktop",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css"),js=read("site/assets/ochre-app.js");
 assert.ok(html.includes('class="founder-layout" id="founder"'));
 assert.ok(html.includes('class="founder-brand-panel founder-portrait-panel"'));
 assert.ok(html.includes('class="founder-info"'));
 assert.ok(html.includes("Ufuk Yusuf Bükük"));
 assert.ok(html.includes('id="contact"'));
 assert.ok(css.includes(".founder-layout{display:grid;grid-template-columns:minmax(220px,.72fr) minmax(0,1.5fr)"));
 assert.ok(css.includes("grid-template-columns:minmax(112px,.36fr) minmax(0,1fr);gap:18px;padding:20px"));
 assert.ok(css.includes(".founder-info h1{font-size:clamp(1.8rem,4vw,3.2rem);overflow-wrap:normal;word-break:normal}"));
 assert.ok(css.includes("@media(max-width:680px)"));
 assert.ok(js.includes('new URLSearchParams(query).get("anchor")'));
 assert.ok(js.includes("function scrollGlobalAnchor(anchor)"));
});

test("mythic navigation uses accessible vector icons and a compact glass dock",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css"),shared=read("site/assets/shared-layout.css"),layout=read("site/assets/shared-layout.js"),js=read("site/assets/ochre-app.js");
 assert.equal((html.match(/class="tab-button/g)||[]).length,5);
 for(const id of ["ana-sayfa","on-izlemeler","duyurular","indir","profil"])assert.ok(html.includes('data-section="'+id+'"'));
 assert.equal((html.match(/class="tab-icon"/g)||[]).length,4);
 assert.ok(html.includes('class="tab-icon wolf-tab-icon"'));
 assert.ok(!["🐺","🌳","📜","🏹","🧿"].some(icon=>html.includes(icon)));
 assert.ok(html.includes('data-aria-tr="Ön İzlemeler"')&&html.includes('data-aria-en="Previews"'));
 assert.ok(css.includes("grid-template-columns:repeat(5,minmax(0,1fr))"));
 assert.ok(css.includes("backdrop-filter:blur(30px) saturate(190%)"));
 assert.ok(css.includes("clip:rect(0,0,0,0)"));
 assert.ok(css.includes("env(safe-area-inset-bottom)"));
 assert.ok(shared.includes(".of-account-symbol{width:22px;height:22px;margin:0!important;padding:0;display:grid"));
 assert.ok(layout.includes("of-mobile-account-link"));
 assert.ok(layout.includes("founder:")&&layout.includes("account:"));
 assert.ok(js.includes("if(changed)window.scrollTo(0,0)"));
});

test("preview and detail tilt setup always receives element collections",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.ok(js.includes('prepareTiltItems($$(".preview-card",host))'));
 assert.ok(js.includes('prepareTiltItems($$(".sheet-description,.sheet-feature-block,.sheet-lore-section,.sheet-media-block,.sheet-actions",sheet)'));
 assert.ok(!js.includes('prepareTiltItems($(".preview-card",host))'));
 assert.ok(!js.includes('prepareTiltItems($(".sheet-description,.sheet-feature-block,.sheet-lore-section,.sheet-media-block,.sheet-actions",sheet)'));
});

test("active app tab exposes aria-current page and inactive tabs expose false",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.ok(js.includes('button.setAttribute("aria-current",active?"page":"false")'));
});


test("preview section is a compact vertical game list, not a media feed",()=>{
 const js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css"),games=JSON.parse(read("site/data/games.json"));
 assert.equal(games.length,1);
 assert.equal(games[0].id,"kokvara-oath");
 assert.ok(js.includes('games.map(game=>openButton(game,"preview-card"'));
 assert.ok(js.includes("https://raw.githubusercontent.com/ufukyusufbukuk/Kokvara-Oath/main/assets/branding/kokvara-oath-icon.jpg"));
 assert.ok(css.includes(".preview-game-icon img{display:block;width:100%;height:100%;object-fit:contain;object-position:center;padding:4px;background:#111416}"));
 assert.ok(js.includes("preview-question-mark"));
 assert.ok(js.includes('Array.from({length:2}'));
 assert.ok(js.includes('state.lang==="tr"?"Yakında":"Coming soon"'));
 assert.ok(css.includes("grid-template-columns:108px minmax(0,1fr) auto"));
 assert.ok(css.includes("min-height:132px"));
 assert.ok(css.includes("preview-coming-state"));
});

test("founder social links use vector brand marks in a consistent order",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css");
 const order=["instagram.com/ochrefoundry","tiktok.com/@soire_e0","youtube.com/@ochrefoundryy","x.com/OchreFoundryDev","threads.com/@ochrefoundry"];
 let previous=-1;
 for(const href of order){const at=html.indexOf(href,html.indexOf('class="social-links"'));assert.ok(at>previous,href+" social order");previous=at;}
 assert.equal((html.match(/class="social-icon"/g)||[]).length,5);
 assert.ok(css.includes(".social-icon svg"));
 assert.ok(css.includes("grid-template-columns:repeat(2,minmax(0,1fr))"));
});

test("mobile global menu places player account first and opens as a full-height scrollable panel",()=>{
 const layout=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css");
 assert.ok(layout.indexOf("of-mobile-account-link")<layout.indexOf("globalLinks.map"));
 assert.ok(layout.includes('navNode.setAttribute("aria-hidden",String(!open))'));
 assert.ok(layout.includes('document.body.classList.toggle("of-menu-open",open)'));
 assert.ok(css.includes("height:calc(100dvh - 70px)"));
 assert.ok(css.includes("overflow-y:auto"));
 assert.ok(css.includes("z-index:1401!important"));
 assert.ok(css.includes(".of-global-nav .of-mobile-account-link"));
 assert.ok(css.includes(".of-global-nav a svg"));
});

test("Ochre ID exposes separate passwordless create-account and existing-account sign-in flows",()=>{
 const html=read("site/account/index.html"),js=read("site/assets/ochre-id.js"),css=read("site/assets/ochre-account.css");
 assert.ok(html.includes('id="auth-mode-signup"'));
 assert.ok(html.includes('id="auth-mode-login"'));
 assert.ok(js.includes('client.auth.signUp({ email, options: { emailRedirectTo: redirectTo } })'));
 assert.ok(js.includes('shouldCreateUser: false'));
 assert.ok(js.includes('function setAuthMode(mode)'));
 assert.ok(css.includes(".auth-mode-switch"));
 assert.ok(css.includes(".auth-mode-button.is-active"));
});


test("home page promotes Ochre Foundry and its creative process, never a game card",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css"),js=read("site/assets/ochre-app.js");
 assert.ok(html.includes("studio-journey"));
 assert.ok(html.includes("studio-manifesto"));
 for(const step of ["Bir fikir doğar","Bir evren kurulur","Dünya oynanır hâle gelir","Oyuncuyla tamamlanır"])assert.ok(html.includes(step));
 assert.ok(!html.includes('id="home-featured"'));
 assert.ok(!js.includes('host.innerHTML=openButton(g,"featured-game"'));
 assert.ok(css.includes(".studio-process{display:grid"));
});

test("global mobile menu gives every destination its own icon and supporting copy",()=>{
 const layout=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css");
 for(const key of ["studio","worlds","log","founder","contact","account"])assert.ok(layout.includes(key+':\'')||layout.includes(key+":['"),key+" icon or copy missing");
 assert.ok(layout.includes("of-menu-copy"));
 assert.ok(layout.includes("of-menu-arrow"));
 assert.ok(css.includes(".of-menu-copy strong"));
 assert.ok(css.includes(".of-global-nav .of-menu-item"));
 assert.ok(css.includes(".of-global-nav .of-mobile-account-link"));
});

test("founder uses the connected GitHub avatar, a distinct founder title and centered empty team cards",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css");
 assert.ok(html.includes("https://avatars.githubusercontent.com/u/361752753?v=4"));
 assert.ok(html.includes("Kurucu ve Yaratıcı Yönetmen"));
 assert.ok(html.includes('id="team-title"'));
 assert.equal((html.match(/class="team-member"/g)||[]).length,3);
 assert.equal((html.match(/class="team-avatar"/g)||[]).length,3);
 assert.ok(css.includes(".team-section{max-width:1020px;margin:52px auto 48px;text-align:center"));
 assert.ok(css.includes(".team-avatar{display:grid;place-items:center"));
});

test("player and founder header symbols are distinct and perfectly centered",()=>{
 const layout=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css");
 assert.ok(layout.includes("founder:'<svg"));
 assert.ok(layout.includes("account:'<svg"));
 assert.ok(css.includes(".of-account-symbol{width:22px;height:22px;margin:0!important"));
 assert.ok(css.includes("justify-self:center;align-self:center"));
});

test("primary account action keeps its icon when the mode label changes",()=>{
 const html=read("site/account/index.html"),js=read("site/assets/ochre-id.js"),css=read("site/assets/ochre-account.css");
 assert.ok(html.includes('class="auth-submit-icon"'));
 assert.ok(html.includes('id="auth-submit-label"'));
 assert.ok(js.includes('$("#auth-submit-label").textContent'));
 assert.ok(!js.includes('$("#auth-submit").textContent'));
 assert.ok(css.includes("#auth-submit{display:flex;align-items:center;justify-content:center"));
});


test("home navigation uses the licensed local Lorc wolf illustration",()=>{
 const html=read("site/index.html"),css=read("site/assets/ochre-app.css"),svg=read("site/assets/wolf-head-lorc.svg");
 assert.ok(html.includes('/assets/wolf-head-lorc.svg'));
 assert.ok(html.includes('class="tab-icon wolf-tab-icon"'));
 assert.ok(svg.includes('viewBox="0 0 512 512"'));
 assert.ok(svg.includes('fill="#d1a36d"'));
 assert.ok(css.includes('.wolf-tab-icon img{display:block;width:42px;height:42px;object-fit:contain;object-position:center'));
});

test("settings drawer replaces the header language switch and exposes distinct categories",()=>{
 const layout=read("site/assets/shared-layout.js"),layoutCss=read("site/assets/shared-layout.css"),js=read("site/assets/ochre-app.js");
 assert.ok(layout.includes("of-settings-panel")&&layout.includes("of-settings-trigger"));
 assert.ok(layout.includes("data-set-language")&&layout.includes("data-settings-tab"));
 assert.ok(!layout.includes("language-toggle"));
 assert.ok(layoutCss.includes(".of-settings-panel.is-open"));
 assert.ok(js.includes("ochre-language-change"));
});
test("preview game artwork is enlarged without cropping",()=>{
 const css=read("site/assets/ochre-app.css"),js=read("site/assets/ochre-app.js");
 assert.ok(css.includes(".preview-game-icon{width:108px;height:108px"));
 assert.ok(css.includes("object-fit:contain;object-position:center;padding:4px"));
 assert.ok(js.includes("kokvara-oath-icon.jpg"));
});
test("founder identity appears once in the visible founder layout and studio copy supports multiple genres",()=>{
 const html=read("site/index.html");
 const profile=html.slice(html.indexOf('class="founder-layout"'),html.indexOf('class="team-section"'));
 assert.equal((profile.match(/<h1/g)||[]).length,1);
 assert.ok(!profile.includes("<strong>UFUK YUSUF BÜKÜK</strong>"));
 assert.ok(html.includes("farklı türlerde ve ölçeklerde özgün oyunlar"));
 assert.ok(html.includes("across genres and scales"));
});


test("account registration uses a guided passwordless email verification flow",()=>{
 const html=read("site/account/index.html"),js=read("site/assets/ochre-id.js"),css=read("site/assets/ochre-account.css");
 assert.equal((html.match(/data-auth-step=/g)||[]).length,3);
 assert.ok(html.includes('id="auth-steps"'));
 assert.ok(html.includes('class="auth-benefits"'));
 assert.ok(html.includes('class="auth-submit-arrow"'));
 assert.ok(html.includes('autocomplete="email"'));
 assert.ok(html.includes('aria-describedby="email-help"'));
 assert.ok(html.includes('data-auth-mode="signup"')&&html.includes('data-auth-mode="login"'));
 assert.ok(js.includes('client.auth.signUp({ email, options: { emailRedirectTo: redirectTo } })'));
 assert.ok(js.includes('client.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo, shouldCreateUser: false } })'));
 assert.ok(js.includes('setAttribute("aria-busy", "true")')&&js.includes('setAttribute("aria-busy", "false")'));
 assert.ok(js.includes("function setAuthStep(step)")&&js.includes("setAuthStep(2)"));
 assert.ok(css.includes(".auth-steps")&&css.includes(".auth-submit-button")&&css.includes("@media(max-width:560px)"));
});
test("settings use one language selector, a fixed monochrome palette and persistent accessibility controls",()=>{
 const js=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css"),theme=read("site/assets/ochre-global-theme.css");
 const q=String.fromCharCode(92)+String.fromCharCode(34);
 for(const tab of ["general","appearance","accessibility","account"])assert.ok(js.includes("data-settings-tab="+q+tab+q),tab+" settings tab missing");
 for(const page of ["general","appearance","accessibility","account"])assert.ok(js.includes("data-settings-page="+q+page+q),page+" settings page missing");
 assert.ok(!js.includes("data-accent="));
 for(const setting of ["reduce-motion","compact-interface","large-text","high-contrast","strong-focus"])assert.ok(js.includes("data-setting="+q+setting+q),setting+" preference missing");
 assert.ok(js.includes('localStorage.setItem("ochre-theme",selected)'));
 assert.ok(js.includes('localStorage.getItem("ochre-theme")'));
 assert.ok(css.includes(".of-palette-summary")&&css.includes(".of-settings-account-link")&&css.includes("body.of-strong-focus"));
 assert.ok(theme.includes("--of-theme-accent:#c58b4a"));
});


test("shared theme switch persists a dark or light 60/30/10 palette",()=>{
 const layout=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css"),theme=read("site/assets/ochre-global-theme.css");
 assert.ok(layout.includes("data-theme-toggle"));
 assert.ok(layout.includes('localStorage.setItem("ochre-theme",selected)'));
 assert.ok(layout.includes("showSettingsToast"));
 assert.ok(css.includes(".of-theme-toggle"));
 assert.ok(theme.includes("--of-theme-bg"));
 assert.ok(theme.includes("body.of-theme-light"));
 assert.ok(theme.includes("@media(prefers-reduced-motion:reduce)"));
});

test("settings are concise, language is selected once, and every preference confirms saving",()=>{
 const layout=read("site/assets/shared-layout.js"),css=read("site/assets/shared-layout.css");
 const q=String.fromCharCode(92)+String.fromCharCode(34);
 for(const tab of ["general","appearance","accessibility","account"])assert.ok(layout.includes("data-settings-tab="+q+tab+q),tab+" settings tab missing");
 assert.ok(!layout.includes("data-settings-tab="+q+"news"+q));
 assert.ok(layout.includes("data-set-language"));
 assert.ok(!layout.includes("of-mobile-language"));
 assert.ok(layout.includes("of-settings-toast"));
 assert.ok(layout.includes("showSettingsToast"));
 assert.ok(css.includes(".of-settings-toast"));
 assert.ok(css.includes("@keyframes settingsToastIn"));
});

test("announcements render as a searchable, category-filtered editorial newsroom",()=>{
 const html=read("site/index.html"),js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css"),news=JSON.parse(read("site/data/announcements.json"));
 assert.ok(html.includes('id="announcement-search"'));
 assert.ok(html.includes('id="announcement-count"'));
 assert.ok(js.includes("function bindAnnouncements()"));
 assert.ok(js.includes("function renderAnnouncements()"));
 assert.ok(js.includes("announcement-featured"));
 assert.ok(js.includes("data-announcement-filter"));
 assert.ok(js.includes("announcement-search"));
 assert.ok(css.includes(".announcement-featured"));
 assert.ok(news.every(item=>["studio","development","game"].includes(item.category)));
 assert.ok(news.every(item=>item.image&&item.tags?.length));
});

test("preview metrics are animated only when verified data exists",()=>{
 const games=JSON.parse(read("site/data/games.json")),js=read("site/assets/ochre-app.js"),css=read("site/assets/ochre-app.css");
 const metrics=games[0].metrics;
 assert.ok(metrics);
 for(const key of ["rating","downloads","players"])assert.ok(Object.hasOwn(metrics,key));
 assert.equal(metrics.rating,null);
 assert.equal(metrics.downloads,null);
 assert.equal(metrics.players,null);
 assert.ok(js.includes("data-preview-metrics"));
 assert.ok(js.includes("metricValue"));
 assert.ok(js.includes("data-count-up"));
 assert.ok(css.includes(".preview-metrics"));
});

test("AI discovery and search metadata remain factual and crawlable",()=>{
 const llms=read("site/llms.txt"),html=read("site/index.html"),robots=read("site/robots.txt"),sitemap=read("site/sitemap.xml");
 assert.ok(llms.includes("Ochre Foundry"));
 assert.ok(llms.includes("KOKVARA OATH"));
 assert.ok(html.includes('rel="canonical"'));
 assert.ok(html.includes('application/ld+json'));
 assert.ok(robots.includes("Sitemap:"));
 assert.ok(sitemap.includes("https://ochre-foundry.pages.dev/"));
});


test("announcement filters use array queries so initial rendering cannot abort app navigation",()=>{
 const js=read("site/assets/ochre-app.js");
 assert.ok(js.includes('$$("[data-announcement-filter]")'));
 assert.ok(js.includes('const filters=$$("[data-announcement-filter]")'));
 assert.ok(js.includes('tabs.addEventListener("click"'));
 assert.ok(js.includes("function bindNavigation()"));
});

test("shared header collapses safely at tablet widths without duplicating the account action",()=>{
 const css=read("site/assets/shared-layout.css");
 assert.ok(css.includes("@media(min-width:768px) and (max-width:1100px)"));
 assert.ok(css.includes(".of-global-nav.is-open{display:flex!important}"));
 assert.ok(css.includes("body.of-menu-open .of-account-link"));
 assert.ok(css.includes("inset:82px 0 0!important"));
});


test("versioned assets force fresh portal CSS and JavaScript after deployment",()=>{
 const html=read("site/index.html");
 assert.ok(html.includes("ochre-app.js?v=20261230-3"));
 assert.ok(html.includes("shared-layout.js?v=20261230-3"));
 assert.ok(html.includes("shared-layout.css?v=20261230-3"));
 assert.ok(html.includes("ochre-app.css?v=20261230-3"));
 assert.ok(html.includes("ochre-global-theme.css?v=20261230-3"));
});

test("mobile account shortcut is hidden on desktop and appears only inside an open menu",()=>{
 const css=read("site/assets/shared-layout.css");
 assert.ok(css.includes(".of-mobile-account-link{display:none!important}"));
 assert.ok(css.includes(".of-global-nav.is-open .of-mobile-account-link{display:flex!important}"));
 assert.ok(css.includes("@media(min-width:768px) and (max-width:1320px)"));
});
