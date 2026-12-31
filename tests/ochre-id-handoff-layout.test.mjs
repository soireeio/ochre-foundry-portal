import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("profile hero is a clean, full-width positioning context", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /#profile-panel \.id-profile-hero\s*\{[^}]*display:block/);
  assert.match(css, /#profile-panel \.id-profile-hero\s*\{[^}]*box-sizing:border-box/);
  assert.match(css, /#profile-panel \.id-avatar-button[^}]*border-radius:50%/);
  assert.match(css, /#profile-panel \.id-avatar-button\s*\{[^}]*position:absolute/);
  assert.match(css, /#profile-panel \.identity-copy\s*\{[^}]*position:absolute/);
});

test("profile identity, OCH-ID, statistics, XP and edit rows have explicit aligned layouts", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /#profile-panel \.id-player-id-row\s*\{[^}]*display:flex/);
  assert.match(css, /#profile-panel \.id-player-id-row\s*\{[^}]*flex-wrap:nowrap/);
  assert.match(css, /\.id-showcase-achievements \.id-showcase-content\s*\{[^}]*grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /#profile-panel \.id-xp-track\s*\{[^}]*width:100%/);
  assert.match(css, /#profile-panel \.id-profile-name-row\s*\{[^}]*display:flex/);
});

test("desktop tabs follow the handoff: horizontal and not sticky", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /@media\s*\(min-width:\s*761px\)[\s\S]*?\.id-tab-nav\s*\{[^}]*flex-direction:row/);
  assert.match(css, /@media\s*\(min-width:\s*761px\)[\s\S]*?\.id-tab-nav\s*\{[^}]*position:static/);
  assert.doesNotMatch(css, /\.id-tab-nav\s*\{[^}]*position:sticky/);
});

test("all five screens keep their own headings and only Profile contains the profile hero", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const js = await read("site/assets/ochre-id-redesign.js");
  for (const id of ["profile-panel","security-panel","games-panel","friends-panel","cloud-panel"]) {
    assert.ok(css.includes("#" + id), "Missing screen styling: " + id);
  }
  assert.match(css, /#profile-panel>\.id-panel-heading\s*\{[^}]*display:none/);
  assert.match(js, /const hd=make\("div","id-panel-heading"\)/);
  assert.match(js, /h\.id=id\+"-heading"/);
});

test("mobile 390px layout prevents overflow and leaves room above the fixed five-tab bar", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\*\s*\{[^}]*box-sizing:border-box/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
  assert.match(css, /\.id-mobile-nav\s*\{[^}]*position:fixed/);
  assert.match(css, /\.id-mobile-nav\s*\{[^}]*grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /\.id-tab-content\s*\{[^}]*padding-bottom:[^;}]*safe-area-inset-bottom/);
  assert.match(css, /@media\s*\(max-width:\s*420px\)/);
});

test("avatar selection is a separate responsive sheet with a centered four-column grid", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-avatar-modal,[\s\S]*?position:fixed/);
  assert.match(css, /\.id-avatar-grid\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /\.id-avatar-option\{[\s\S]*?align-items:center/);
  assert.match(css, /@media\(max-width:760px\)[\s\S]*?\.id-avatar-sheet\{[^}]*height:100dvh/);
});

test("motion is short, compositor-friendly, and respects reduced-motion", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /@keyframes\s+idContentReveal/);
  assert.match(css, /animation:[^;]*\.28s/);
  assert.doesNotMatch(css, /animation:[^;]*infinite/i);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /animation:\s*none\s*!important/);
});


test("Step 1 palette and profile-only heading remain intact after the showcase revision", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(css, /--id-bg:#101014/);
  assert.match(css, /--id-surface:#18181C/i);
  assert.match(css, /--id-raised:#20232A/i);
  assert.match(css, /--id-ochre:#d9a441/i);
  assert.match(css, /#profile-panel \.id-profile-hero\s*\{[^}]*height:174px/);
  assert.match(css, /#profile-panel \.id-profile-banner\s*\{[^}]*height:96px/);
  assert.match(css, /#profile-panel \.id-avatar-button\s*\{[^}]*width:84px/);
  assert.match(css, /#profile-panel \.identity-copy\s*\{[^}]*left:112px/);
  assert.match(css, /\.id-mobile-nav\s*\{[^}]*position:fixed/);
  assert.match(js, /const defs=\[[\s\S]*?\["profile","Profil"[\s\S]*?\["security","Güvenlik"[\s\S]*?\["games","Oyunlar"[\s\S]*?\["friends","Arkadaşlar"[\s\S]*?\["cloud","Bulut"/);
  assert.match(js, /passportTitle\.hidden=key!=="profile"/);
});


test("Profile is a player showcase and moves all account editing into a sheet", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(css, /#profile-panel \.id-profile-hero\s*\{[^}]*height:174px/);
  assert.match(css, /#profile-panel \.id-profile-banner\s*\{[^}]*height:96px/);
  assert.match(css, /#profile-panel \.id-avatar-button\s*\{[^}]*width:84px/);
  assert.match(css, /#profile-panel \.id-profile-pill\s*\{[^}]*border-radius:999px/);
  assert.match(css, /#id-profile-edit-modal\s*\{[^}]*position:fixed/);
  assert.match(js, /id-profile-edit-modal/);
  assert.match(js, /id-sheet-avatar/);
  assert.match(js, /id-profile-sheet-form/);
  assert.match(js, /id-profile-sheet-country/);
  assert.match(js, /id-profile-sheet-signout/);
  assert.match(js, /row\.classList\.contains\("unlocked"\)/);
  assert.doesNotMatch(js, /çevrimiçi durumu bilinmiyor/i);
  assert.doesNotMatch(js, /OCHRE ID","Kimlik hesabı","AKTİF"/);
});

test("Profile showcase has descriptive empty states and uses no invented game cover art", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(js, /Henüz yayımlanmış başarım kataloğu yok/);
  assert.match(js, /Henüz vitrine eklenmiş oyun yok/);
  assert.match(js, /Oyun oturumların burada platform ve süre bilgileriyle görünür/);
  assert.doesNotMatch(js, /cloneNode\(true\).*?game/i);
  assert.match(css, /\.id-profile-game-art/);
  assert.match(css, /\.id-profile-activity-empty/);
});

test("Profile revision removes legacy stats and uses compact controls with explicit icon dimensions", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(js, /realLevelSource/);
  assert.match(js, /stats\.hidden=true/);
  assert.doesNotMatch(js, /<span class="id-avatar-pencil"/);
  assert.match(js, /width="18" height="18"/);
  assert.match(js, /setAttribute\("width","24"\)/);
  assert.match(js, /setAttribute\("height","24"\)/);
  assert.match(js, /avatarButton\?\.addEventListener\("click",openProfileSheet\)/);
  assert.match(js, /M12 12a4 4 0 1 0 0-8/);
  assert.match(css, /#profile-panel \.id-avatar-button[^}]*border-radius:50%/);
  assert.match(css, /\.id-showcase-heading h3[^}]*font-size:17px/);
  assert.match(css, /\.id-profile-banner\{[^}]*border-radius:14px/);
  assert.match(css, /\.id-player-id-pill\{[\s\S]*?display:flex/);
  assert.match(css, /\.id-avatar-pencil\s*\{[^}]*display:none/);
});


test("signed-in account shell keeps the shared header and aligns Ochre ID beside the player name", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const js = await read("site/assets/ochre-id-redesign.js");
  const html = await read("site/account/index.html");
  assert.doesNotMatch(css, /:has\(#passport-panel:not\(\[hidden\]\)\) #of-site-header[^}]*display:none/);
  assert.match(css, /#of-site-header\s*\{[^}]*display:block/);
  assert.match(css, /#profile-panel \.id-profile-name-row\s*\{[^}]*display:flex/);
  assert.match(js, /nameRow\.append\(idPill\)/);
  assert.match(js, /identityCopy\.replaceChildren\(nameRow,usernameNode\)/);
  assert.match(html, /shared-layout\.js/);
});


test("Discord-inspired profile identity opens one profile editor from the avatar, without a top edit control", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(js, /id-profile-edit-button/);
  assert.match(js, /top\.hidden=true/);
  assert.match(js, /avatarButton\?\.addEventListener\("click",openProfileSheet\)/);
  assert.match(js, /id-profile-edit-preview/);
  assert.match(js, /id-profile-edit-username/);
  assert.match(js, /id-sheet-avatar/);
  assert.match(js, /openAvatar\(\)/);
  assert.match(js, /returnToProfileSheet/);
  assert.match(css, /\.id-profile-edit-preview/);
  assert.match(css, /\.id-profile-edit-username/);
  assert.match(css, /#profile-panel \.id-avatar-button[^}]*cursor:pointer/);
});


test("player showcase presents achievements, featured games and real recent activity without a friends section", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(js, /makeShowcase\("achievements","Başarımlar"/);
  assert.match(js, /makeShowcase\("games","Öne Çıkan Oyun"/);
  assert.match(js, /makeShowcase\("activity","Son Aktivite"/);
  assert.doesNotMatch(js, /makeShowcase\("friends"/);
  assert.match(js, /achievementSource/);
  assert.match(js, /gameSource/);
  assert.match(js, /activitySource\?Array\.from/);
  assert.match(js, /\[achievementSource,activitySource,gameSource\]/);
});

test("showcase rows have aligned achievement, game and activity details", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-profile-achievement-row\s*\{[^}]*grid-template-columns:32px minmax\(0,1fr\) auto/);
  assert.match(css, /\.id-profile-game-feature\s*\{[^}]*display:grid/);
  assert.match(css, /\.id-profile-activity-item\s*\{[^}]*grid-template-columns:22px minmax\(0,1fr\) auto/);
  assert.match(css, /\.id-profile-showcase::before\s*\{[^}]*width:84px/);
});

test("profile removes the friends showcase and uses one centered separator below level statistics", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(js, /makeShowcase\("friends"/);
  assert.match(js, /const statSources=\[\["games","Oyun","#stat-games"\],\["achievements","Başarım","#stat-achievements"\],\["playtime","Oyun Süresi","#stat-playtime"\]\]/);
  assert.match(css, /\.id-profile-stats\s*\{[^}]*border-bottom:0/);
  assert.match(css, /\.id-profile-showcase::before\s*\{[^}]*margin:0 auto/);
  assert.match(css, /\.id-profile-showcase::before\s*\{[^}]*width:84px/);
});

test("profile showcase renders descriptive achievement, game and activity content even when sources are empty", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(js, /id-profile-achievement-row/);
  assert.match(js, /achievement-status/);
  assert.match(js, /Henüz yayımlanmış başarım kataloğu yok/);
  assert.match(js, /id-profile-game-art/);
  assert.match(js, /Henüz vitrine eklenmiş oyun yok/);
  assert.match(js, /id-profile-activity-empty/);
  assert.match(js, /Oyun oturumların burada platform ve süre bilgileriyle görünür/);
  assert.match(css, /\.id-profile-achievement-row/);
  assert.match(css, /\.id-profile-game-art/);
  assert.match(css, /\.id-profile-activity-empty/);
});

test("friends tab removes player search while retaining a full-width friends list and useful empty state", async () => {
  const html = await read("site/account/index.html");
  const js = await read("site/assets/ochre-id.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(html, /friend-search-form|friend-player-id|friend-status/);
  assert.doesNotMatch(js, /friend-search-form|friend-player-id/);
  assert.match(html, /id="friends-list"/);
  assert.match(js, /Henüz arkadaş bağlantısı yok/);
  assert.match(css, /#friends-panel \.friend-list\s*\{[^}]*width:100%/);
  assert.match(css, /#friends-panel \.friend-list \.id-friends-empty/);
});


test("AAA profile pass strengthens the player hero, progression, showcase and responsive themes", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const html = await read("site/account/index.html");
  assert.ok(css.includes("kokvara-hero-background.png"));
  assert.ok(css.includes("id-profile-banner:after") && css.includes("ulukayin-nine-branches.svg"));
  assert.ok(css.includes("id-profile-level-head"));
  assert.ok(css.includes("id-profile-stats"));
  assert.ok(css.includes("id-profile-achievement-row"));
  assert.ok(css.includes("id-profile-game-feature"));
  assert.ok(css.includes("id-profile-activity-item"));
  assert.ok(css.includes("@media(min-width:900px)"));
  assert.ok(css.includes("@media(max-width:390px)"));
  assert.ok(css.includes("body.of-theme-light.of-account-page #profile-panel"));
  assert.ok(html.includes("ochre-id-aaa.css?v=20261231-profile-aaa-1"));
});

test("Security command center renders only authenticated telemetry and clearly scoped control coverage", async () => {
  const auth = await read("site/assets/ochre-id.js");
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  const html = await read("site/account/index.html");
  assert.ok(auth.includes("ochre-security-telemetry"));
  assert.ok(auth.includes("mfaTelemetry.available"));
  assert.ok(auth.includes("user.last_sign_in_at"));
  assert.ok(auth.includes("user.created_at"));
  assert.ok(auth.includes("assurance.data.currentLevel"));
  assert.ok(js.includes("ochre-security-telemetry"));
  assert.ok(js.includes("id-security-coverage-percent"));
  assert.ok(js.includes("id-security-focus-mfa"));
  assert.doesNotMatch(js, /securityScore|security-score|activeDeviceCount|ipAddress/);
  assert.ok(html.includes("id-security-command"));
  assert.ok(html.includes("id-security-coverage-progress"));
  assert.ok(html.includes("id-security-last-login"));
  assert.ok(html.includes("not an overall security score"));
  assert.ok(css.includes("id-security-readouts"));
  assert.ok(css.includes('data-state="review"'));
  assert.ok(css.includes("@media(max-width:620px)"));
  assert.ok(css.includes("@media(max-width:380px)"));
  assert.ok(css.includes("prefers-reduced-motion:reduce"));
  assert.ok(html.includes("ochre-id-redesign.js?v=20270101-security-aaa-2"));
  assert.ok(html.includes("ochre-id-aaa.css?v=20270101-security-aaa-2"));
});


test("Trellix-inspired security dashboard uses only real account telemetry", async () => {
  const html = await read("site/account/index.html");
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(html, /id-security-gauge/);
  assert.match(html, /IDENTITY AUTHENTICATION SIGNALS/);
  assert.match(js, /gauge\.style\.setProperty\("--coverage"/);
  assert.match(js, /id-security-coverage-percent/);
  assert.match(css, /\.id-security-gauge\s*\{/);
  assert.match(css, /grid-template-columns:repeat\(6,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:620px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);\n  assert.match(js, /PARTIAL VISIBILITY/);\n  assert.match(js, /aria-valuetext/);
  assert.doesNotMatch(js, /activeDeviceCount|threatCount|failedLoginCount|ipAddress|attackMap/i);
});
\n\ntest("security interface uses Ochre graphite and brass styling with truthful partial telemetry states", async () => {\n  const html = await read("site/account/index.html");\n  const js = await read("site/assets/ochre-id-redesign.js");\n  const css = await read("site/assets/ochre-id-aaa.css");\n  assert.match(html, /id-security-coverage-summary/);\n  assert.match(html, /SECURITY CONTROL MATRIX/);\n  assert.match(js, /data\\.mfaAvailable\\?\\(data\\.mfaEnabled\\?"secure":"attention"\\):"unknown"/);\n  assert.match(js, /data\\.mfaAvailable\\?"clear":"partial"/);\n  assert.match(css, /security-ochre-operations/);\n  assert.match(css, /body\\.of-theme-light\\.of-account-page #security-panel/);\n  assert.match(css, /:focus-visible/);\n});\n