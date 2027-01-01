import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getPasswordStrength } from "../site/assets/ochre-id-auth-core.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("password strength requires length and all four character groups for strong", () => {
  assert.deepEqual(getPasswordStrength(""), { score: 0, label: "weak" });
  assert.equal(getPasswordStrength("short").label, "weak");
  assert.equal(getPasswordStrength("longpassword12").label, "fair");
  assert.equal(getPasswordStrength("Longpassword12").score, 3);
  assert.deepEqual(getPasswordStrength("Longpassword12!"), { score: 4, label: "strong" });
});

test("shared theme keeps both sun and moon states with the Ulukayin ornament", async () => {
  const source = await read("../site/assets/shared-layout.js");
  assert.match(source, /of-theme-icon-moon/);
  assert.match(source, /of-theme-icon-sun/);
  assert.match(source, /of-theme-ornament/);
  assert.match(source, /of-scroll-progress/);
});

test("newsroom search is expandable and retains its filter input", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  assert.match(html, /id="announcement-search-toggle"/);
  assert.match(html, /id="announcement-search-panel"/);
  assert.match(html, /id="announcement-search"/);
  assert.match(script, /announcement-search-toggle/);
  assert.match(script, /event\.key\s*===\s*"Escape"/);
});

test("account password fields have independent visibility and strength guidance", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  assert.equal((html.match(/data-password-toggle/g) || []).length, 5);
  assert.match(html, /id="password-strength"/);
  assert.equal((html.match(/data-password-rule=/g) || []).length, 5);
  assert.match(script, /getPasswordStrength/);
  assert.match(script, /data-password-toggle/);
});

test("account progress uses numbered completion states and skeletons clear on readiness", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(html, /id="of-account-skeleton"/);
  assert.match(script, /setAuthStep\(3\)/);
  assert.match(script, /finishAccountLoading/);
  assert.match(css, /\.auth-steps::before/);
  assert.match(script, /marker\.textContent = complete \? "✓"/);
});

test("portal skeleton clears after data initialization and scroll progress is motion-safe", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  const sharedCss = await read("../site/assets/shared-layout.css");
  const appCss = await read("../site/assets/ochre-app.css");
  assert.match(html, /id="of-app-skeleton"/);
  assert.match(script, /of-app-skeleton/);
  assert.match(script, /finally/);
  assert.match(sharedCss, /of-scroll-progress/);
  assert.match(sharedCss, /of-global-skeleton/);
  assert.match(sharedCss, /prefers-reduced-motion/);
  assert.match(await read("../site/assets/shared-layout.js"), /of-global-skeleton/);
  assert.match(appCss, /ofSkeletonShimmer/);
});



test("theme changes avoid page-wide color transitions and keep only the icon motion", async () => {
  const theme = await read("../site/assets/ochre-global-theme.css");
  const shared = await read("../site/assets/shared-layout.css");
  assert.doesNotMatch(theme, /transition:background-color\s*\.32s/);
  assert.match(shared, /of-theme-icon\{[^}]*transition:transform \.18s ease-out,opacity \.12s linear/);
  assert.match(shared, /of-theme-toggle\{[^}]*contain:paint/);
});

test("account page removes the repeated studio introduction and ecosystem rail", async () => {
  const html = await read("../site/account/index.html");
  const shared = await read("../site/assets/shared-layout.css");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(html, /<body class="of-account-page">/);
  assert.doesNotMatch(html, /OCHRE FOUNDRY \/ OYUNCU EKOSİSTEMİ|Tek hesap\.<br|Bütün dünyalar\.|ecosystem-rail/);
  assert.match(shared, /body\.of-account-page \.of-brand-copy\{display:none!important\}/);
  assert.match(css, /body\.of-account-page \.account-layout\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
});


test("preference toast clears the bottom navigation and has a distinct exit state", async () => {
  const shared = await read("../site/assets/shared-layout.css");
  const script = await read("../site/assets/shared-layout.js");
  assert.match(shared, /bottom:calc\(88px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(shared, /\.of-settings-toast\.is-leaving\{[^}]*opacity:0/);
  assert.match(script, /settingsToast\.classList\.add\("is-leaving"\)/);
  assert.match(script, /settingsToastHideTimer/);
});

test("settings gear is centered and scroll progress avoids layout reads on every scroll frame", async () => {
  const shared = await read("../site/assets/shared-layout.css");
  const script = await read("../site/assets/shared-layout.js");
  assert.match(shared, /\.of-settings-trigger\{[^}]*align-items:center/);
  assert.match(shared, /\.of-settings-trigger svg\{[^}]*margin:auto/);
  assert.match(script, /scrollProgressRange = Math\.max\(root\.scrollHeight, document\.body\.scrollHeight\) - window\.innerHeight/);
  assert.match(script, /scrollProgressFill\.style\.transform = "scaleY\("/);
  assert.doesNotMatch(script, /const updateScrollProgress = \(\) => \{[\s\S]{0,300}root\.scrollHeight/);
});


test("account progress aligns each numbered step and marks completed steps green", async () => {
  const script = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(script, /marker\.textContent = complete \? "✓" : String\(index \+ 1\)/);
  assert.match(css, /\.auth-steps li\{[^}]*align-items:center;[^}]*text-align:center/);
  assert.match(css, /\.auth-steps li\.is-complete>\.auth-step-marker\{[^}]*#(?:3f8f62|398b5a|2f855a)/i);
  assert.match(css, /--auth-step-progress/);
});

test("preference toast sits clear of the mobile menu and animates in and out", async () => {
  const css = await read("../site/assets/shared-layout.css");
  assert.match(css, /\.of-settings-toast\{[\s\S]*?bottom:calc\(112px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /@media\(max-width:767px\)\{[\s\S]*?\.of-settings-toast\{bottom:calc\(98px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /\.of-settings-toast\.is-visible\{[^}]*animation:settingsToastIn/);
  assert.match(css, /\.of-settings-toast\.is-leaving\{[^}]*opacity:0/);
});

test("settings gear uses a centered symmetrical icon and scroll indicator remains paint-contained", async () => {
  const script = await read("../site/assets/shared-layout.js");
  const css = await read("../site/assets/shared-layout.css");
  assert.match(script, /M19\.96 10\.02 L21\.85 10\.26[\s\S]*?circle cx="12" cy="12"/);
  assert.match(css, /\.of-settings-trigger\{[^}]*place-items:center/);
  assert.match(css, /\.of-scroll-progress\{[^}]*contain:layout paint style/);
  assert.match(script, /const updateScrollProgress = \(\) => \{[\s\S]*?scrollProgressFill\.style\.transform = "scaleY\("/);
  assert.doesNotMatch(script, /const updateScrollProgress = \(\) => \{[\s\S]{0,500}(?:scrollHeight|getBoundingClientRect)/);
});


test("account progress labels sit below centered markers and scroll fill reaches the exact track boundary", async () => {
  const accountCss = await read("../site/assets/ochre-account.css");
  const sharedCss = await read("../site/assets/shared-layout.css");
  const sharedJs = await read("../site/assets/shared-layout.js");
  assert.match(accountCss, /\.auth-steps li\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(accountCss, /\.auth-steps li>\.auth-step-marker\{[^}]*grid-row:auto/);
  assert.match(sharedCss, /\.of-scroll-progress-fill\{[^}]*height:auto;max-height:none;bottom:22px/);
  assert.match(sharedJs, /scrollProgress\.style\.setProperty\("--of-scroll-progress", String\(progress\)\)/);
  assert.match(sharedCss, /\.of-scroll-progress-root\{[^}]*bottom:3px/);
});


test("signed-out account shortcuts focus the current username field", async () => {
  const html = await read("../site/account/index.html");
  assert.match(html, /document\.querySelector\('#auth-username'\)\?\.focus/);
  assert.doesNotMatch(html, /document\.querySelector\('#email'\)\?\.focus/);
});


test("Ochre ID redesign keeps auth separate and exposes five responsive account tabs", async () => {
  const html = await read("../site/account/index.html");
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(html, /ochre-id-redesign\.css/);
  assert.match(html, /ochre-id-redesign\.js/);
  for (const tab of ["Profil", "Güvenlik", "Oyunlar", "Arkadaşlar", "Bulut"]) assert.ok(ui.includes('"' + tab + '"'));
  assert.match(ui, /id-confirm-yes/);
  assert.match(ui, /id-confirm-no/);
  assert.match(ui, /ochre-id-avatar/);
  assert.match(ui, /ochre-id-country/);
  assert.match(ui, /Oyun verisi bağlanınca dolacak/);
  assert.match(ui, /presence servisi bağlı değil/);
  assert.doesNotMatch(ui, /createClient|auth\.signUp|auth\.signIn/);
  assert.match(css, /#101014/);
  assert.match(css, /#18181c/);
  assert.match(css, /#20232a/);
  assert.match(css, /#d9a441/);
  assert.match(css, /#35b350/);
  assert.match(css, /#f85149/);
  assert.match(css, /@media\(max-width:420px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /position:\s*sticky/);
});


test("Ochre ID mobile navigation hides while signed out and avatar cancel clears pending confirmation", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /mobile\.hidden=passport\.hidden/);
  assert.match(ui, /modal\.hidden=true;hideConfirm\(\)/);
  assert.match(ui, /platformPlan/);
  assert.match(ui, /id-friend-group/);
  assert.match(css, /\.id-mobile-nav\[hidden\]\{display:none!important\}/);
});


test("Ochre ID page disables the shared sticky header and floating scroll rail", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /#of-site-header\{position:static!important/);
  assert.match(css, /\.of-scroll-progress\{display:none!important\}/);
});


test("Ochre ID tabs are keyboard-accessible and expose correct tab semantics", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /nav\.setAttribute\("role","tablist"\)/);
  assert.match(ui, /b\.setAttribute\("role","tab"\)/);
  assert.match(ui, /p\.setAttribute\("role","tabpanel"\)/);
  assert.match(ui, /ArrowRight/);
  assert.match(ui, /ArrowLeft/);
  assert.match(ui, /aria-selected/);
});

test("Ochre ID avatar confirmation stays above the modal and mobile navigation", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /\.id-confirm-bar\{position:fixed;z-index:70/);
  assert.match(css, /\.id-avatar-sheet\{[^}]*height:100dvh;max-height:100dvh/);
  assert.match(css, /\.id-tab-button:focus-visible/);
  assert.match(css, /\.id-mobile-tab:focus-visible/);
});

test("Ochre ID friend grouping handles Turkish and English labels without inventing presence", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /INCOMING REQUEST\|GELEN İSTEK/);
  assert.match(ui, /id-presence-dot/);
  assert.match(ui, /Çevrimiçi durumu bağlı değil/);
  assert.match(css, /\.id-presence-dot/);
});


test("Ochre ID game detail uses only recorded session data and has a close action", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /id-game-modal-playtime/);
  assert.match(ui, /id-game-modal-last/);
  assert.match(ui, /id-game-modal-action/);
  assert.match(ui, /data-game-close/);
  assert.match(ui, /activity-row/);
});


test("Ochre ID browser QA covers desktop, 390px mobile and real confirmation interactions", async () => {
  const script = await read("../tests/ochre-id-browser-qa.mjs");
  const workflow = await read("../.github/workflows/ochre-id-tests.yml");
  assert.match(script, /google-chrome/);
  assert.match(script, /Page\.captureScreenshot/);
  assert.match(script, /390/);
  assert.match(script, /id-confirm-yes/);
  assert.match(script, /id-confirm-no/);
  assert.match(workflow, /node tests\/ochre-id-browser-qa\.mjs/);
});


test("Ochre ID profile follows the supplied PDF hierarchy and actions", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /make\("div","id-profile-banner"\)/);
  assert.match(ui, /identityCopy\.replaceChildren\(playerName,usernameNode,countryNode\)/);
  assert.match(ui, /\["#stat-playtime","OYNAMA","PLAY TIME"\]/);
  assert.match(ui, /\[null,"ÖLÜM","DEATHS"\]/);
  assert.match(ui, /make\("section","id-level-section"\)/);
  assert.match(ui, /makeRow\("avatar","Avatarı Değiştir"/);
  assert.match(ui, /makeRow\("name","Görünen Ad"/);
  assert.match(ui, /makeRow\("country","Ülke"/);
  assert.match(ui, /makeRow\("ochre-id","Ochre ID"/);
  assert.match(ui, /makeRow\("ochre-play","Ochre Play"/);
  assert.match(ui, /makeRow\("ochre-cloud","Ochre Cloud"/);
  assert.match(ui, /showConfirm\("Ülke değişikliği kaydedilsin\?"/);
  assert.match(ui, /showConfirm\("Görünen ad değişikliği kaydedilsin\?"/);
  assert.match(ui, /ochre-profile-saved/);
  assert.match(ui, /ochre-profile-loaded/);
  assert.match(ui, /oldSteps\?\.remove\(\)/);
  assert.match(css, /#profile-panel \.id-profile-banner/);
  assert.match(css, /#profile-panel \.id-avatar-button\{[^}]*position:absolute/);
  assert.match(css, /#profile-panel \.id-profile-row\{[^}]*border-bottom:1px solid/);
});

test("Ochre ID Games tab uses the new featured and two-column library layout", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const html = await read("../site/account/index.html");
  const css = await read("../site/assets/ochre-id-aaa.css");
  assert.match(html, /id-feature-cover/);
  assert.match(html, /KOKVARA OATH/);
  assert.match(html, /id-game-coming/);
  assert.match(ui, /id-achievement-orb/);
  assert.match(ui, /id-social-avatar-rail/);
  assert.match(ui, /id-event-list/);
  assert.match(css, /\.id-feature-cover\{[^}]*aspect-ratio:16\/9/);
  assert.match(css, /\.game-card \.id-game-cover\{[^}]*aspect-ratio:4\/3/);
  assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
});


test("Ochre ID country selector includes a full ISO country list with localized flag labels", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /countryCodes/);
  assert.match(ui, /Intl\.DisplayNames/);
  assert.match(ui, /flagFor/);
  assert.match(ui, /countrySelect\.innerHTML/);
});


test("Ochre ID profile uses a 16px single-column page gutter and clears the bottom navigation", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /account-layout:has\(#profile-panel\.is-active\)\{[^}]*width:min\(760px,calc\(100% - 32px\)\)/);
  assert.match(css, /#profile-panel\{[^}]*var\(--profile-nav-clearance\)/);
  assert.match(css, /\.id-mobile-tab\{[^}]*min-height:52px/);
});


test("Ochre ID desktop tabs follow the PDF handoff with a horizontal top rail, not a left sidebar", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /aria-orientation","horizontal"/);
  assert.match(css, /\.id-tab-nav\{[^}]*flex-direction:row/);
  assert.match(css, /\.id-workspace-shell\{[^}]*flex-direction:column/);
  assert.doesNotMatch(css, /\.id-tab-nav\{display:flex;flex-direction:column/);
});


test("Ochre ID profile heading and sign-out stay aligned in the top row", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /passportTitle\.textContent=document\.documentElement\.lang===\"en\"\?\"Profile\":\"Profil\"/);
  assert.match(css, /passport-top #sign-out\{[^}]*min-height:48px[^}]*border-radius:999px/);
  assert.match(css, /passport-top \.card-kicker\{display:none/);
  assert.match(css, /\.id-tab-button\s*\{[^}]*border-radius:\s*999px/);
  assert.match(css, /\.id-mobile-nav\s*\{[^}]*border-radius:\s*999px/);
});


test("Ochre ID profile keeps truthful empty states and removes the old stepper", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const auth = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(auth, /user_metadata\?\.username/);
  assert.match(auth, /dataset\.available = "false"/);
  assert.match(auth, /dataset\.available = String\(stats\?/);
  assert.match(ui, /warningRow\.hidden=Boolean\(profileUser\)/);
  assert.match(ui, /oldSteps\?\.remove\(\)/);
  assert.match(ui, /value\.textContent="—"/);
  assert.match(ui, /levelValue\.textContent=levelAvailable/);
  assert.doesNotMatch(ui, /id-profile-bio|id-stat-capsule|id-profile-status-dot|id-profile-completion/);
  assert.match(css, /#profile-panel \.id-xp-track::before,[\s\S]*?content:none!important/);
  assert.match(css, /#profile-panel \.id-profile-banner/);
});

test("Ochre ID profile uses the PDF's open rows, banner and separated level track", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  const html = await read("../site/account/index.html");
  const auth = await read("../site/assets/ochre-id.js");
  assert.equal((css.match(/\.id-profile-hero\s*\{/g) || []).length, 1);
  assert.doesNotMatch(css, /id-stat-capsule|id-profile-edit-form|id-profile-bio-input/);
  assert.match(css, /#profile-panel \.id-profile-banner\{[^}]*height:clamp\(76px,9vw,86px\)/);
  assert.match(css, /#profile-panel \.id-avatar-button\{[^}]*border-radius:50%/);
  assert.match(css, /#profile-panel \.id-player-id-row\{[^}]*border-radius:0/);
  assert.match(css, /#profile-panel \.id-xp-track\{[^}]*overflow:hidden/);
  assert.match(css, /#profile-panel \.id-xp-track::before,[\s\S]*?display:none!important/);
  assert.match(css, /#profile-panel \.id-profile-row\{[^}]*border-bottom:1px solid/);
  assert.match(css, /#profile-panel \.id-profile-inline-editor\[hidden\]\{display:none!important\}/);
  assert.match(css, /#profile-panel \.id-profile-inline-save\{[^}]*min-height:48px/);
  assert.match(css, /#profile-panel #copy-player-id\{[^}]*min-height:48px/);
  assert.match(css, /#profile-panel \.id-username-verify\{[^}]*min-height:48px/);
  assert.match(css, /#profile-panel\{[^}]*safe-area-inset-bottom/);
  assert.match(auth, /if \(avatarTarget && !avatarTarget\.classList\.contains\("id-avatar-button"\)\)/);
  assert.match(auth, /ochre-profile-loaded/);
  assert.match(html, /ochre-id-redesign\.css\?v=20261231-profile-9/);
  assert.match(html, /ochre-id-redesign\.js\?v=20261231-profile-9/);
  assert.match(html, /ochre-id\.js\?v=20261231-profile-9/);
});

test("Ochre ID profile cache and responsive constraints match the current handoff implementation", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  const html = await read("../site/account/index.html");
  assert.equal((css.match(/\.id-profile-hero\s*\{/g) || []).length, 1);
  assert.equal((css.match(/\.id-profile-banner\s*\{/g) || []).length, 1);
  assert.equal((css.match(/\.id-xp-track\s*\{/g) || []).length, 1);
  assert.match(css, /@media\(max-width:767px\)[\s\S]*?\.id-mobile-tab\{min-height:52px/);
  assert.match(css, /#passport-panel\[data-active-tab="profile"\] \.passport-top #sign-out\{[^}]*min-height:48px/);
  assert.match(css, /#profile-panel \.id-profile-row-trigger/);
  assert.doesNotMatch(css, /width:min\(100%,230px\)|id-stat-capsule/);
  assert.match(html, /ochre-id-redesign\.css\?v=20261231-profile-9/);
  assert.match(html, /ochre-id-redesign\.js\?v=20261231-profile-9/);
  assert.match(html, /ochre-id\.js\?v=20261231-profile-9/);
});
