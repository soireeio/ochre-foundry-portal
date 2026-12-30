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
  assert.equal((html.match(/data-password-toggle/g) || []).length, 2);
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
  assert.match(script, /scrollProgress\.style\.setProperty\("--of-scroll-progress", String\(progress\)\)/);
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
  assert.match(script, /M9\.8 2\.8h4\.4/);
  assert.match(css, /\.of-settings-trigger\{[^}]*place-items:center/);
  assert.match(css, /\.of-scroll-progress\{[^}]*contain:layout paint style/);
  assert.match(script, /const updateScrollProgress = \(\) => \{[\s\S]*?scrollProgress\.style\.setProperty\("--of-scroll-progress"/);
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


test("mobile and compact tablet navigation exposes all five sections in one row", async () => {
  const html = await read("../site/index.html");
  const css = await read("../site/assets/ochre-app.css");
  const script = await read("../site/assets/ochre-app.js");
  const nav = html.match(/<nav class="primary-tabs"[\s\S]*?<\/nav>/)?.[0] ?? "";
  assert.equal((nav.match(/class="tab-button/g) || []).length, 5);
  assert.match(css, /@media\(max-width:900px\)[\s\S]*?grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /\.tab-indicator\{[^}]*width:calc\(\(100% - 14px\)\/5\)/);
  assert.match(script, /matchMedia\("\(max-width:900px\)"\)/);
  assert.match(script, /tabs\.addEventListener\("click",e=>\{const button=e\.target\.closest\("\[data-section\]"/);
});

test("compact mobile and tablet layouts disable expensive fixed visual layers", async () => {
  const css = await read("../site/assets/ochre-app.css");
  assert.match(css, /@media\(max-width:900px\)[\s\S]*?body\.ochre-app:before\{content:none\}/);
  assert.match(css, /@media\(max-width:900px\)[\s\S]*?\.primary-tabs\{[^}]*backdrop-filter:none/);
});
test("scroll indicator performs one compositor update without duplicate inline transforms", async () => {
  const script = await read("../site/assets/shared-layout.js");
  const css = await read("../site/assets/shared-layout.css");
  const updater = script.match(/const updateScrollProgress = \(\) => \{([\s\S]*?)\n\};/)?.[1] ?? "";
  assert.match(updater, /scrollProgress\.style\.setProperty\("--of-scroll-progress"/);
  assert.doesNotMatch(updater, /style\.transform/);
  assert.match(css, /\.of-scroll-progress-fill\{[^}]*transform:scaleY\(var\(--of-scroll-progress,0\)\)/);
  assert.match(css, /\.of-scroll-progress-tree\{[^}]*filter:none/);
});

test("account explains disabled Supabase signups instead of showing a generic failure", async () => {
  const script = await read("../site/assets/ochre-id.js");
  assert.match(script, /signup_disabled|otp_disabled/);
  assert.match(script, /yeni kayıtlar şu anda kapalı|new account registrations are currently disabled/i);
});
