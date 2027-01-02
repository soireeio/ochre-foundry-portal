import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("account header keeps only theme, player avatar and menu after the studio mark", async () => {
  const js = await read("site/assets/shared-layout.js");
  const header = js.slice(js.indexOf("mount.innerHTML="), js.indexOf("mount.insertAdjacentHTML"));
  const theme = header.indexOf('class=\\"of-theme-toggle\\"');
  const avatar = header.indexOf('class=\\"of-account-link\\"');
  const menu = header.indexOf('class=\\"menu-toggle\\"');
  assert.ok(theme >= 0 && avatar > theme && menu > avatar);
  assert.equal(header.includes("of-settings-trigger"), false);
  assert.equal(header.includes("of-global-nav"), true);
});

test("profile toolbar opens editing and the existing settings drawer from one compact action row", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const shared = await read("site/assets/shared-layout.js");
  assert.match(js, /id-profile-edit-button/);
  assert.match(js, /profileSettingsButton\.dataset\.openSettings/);
  assert.match(js, /profileEditButton\.addEventListener\("click",openProfileSheet\)/);
  assert.match(shared, /closest\("\[data-open-settings\]"\)/);
  assert.match(shared, /activeSettingsTrigger\.setAttribute\("aria-expanded","false"\)/);
});

test("selected profile avatar is reflected in the top-bar player shortcut", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(js, /of-account-symbol/);
  assert.match(js, /headerAvatarSymbol\.innerHTML=icon\(key\)/);
  assert.match(js, /headerAvatarLink\.addEventListener\("click"/);
});

test("recent activity empty state does not reserve a second metadata row", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(js, /id-profile-activity-empty-preview/);
  assert.doesNotMatch(css, /id-profile-activity-empty-preview/);
  assert.match(css, /\.id-profile-activity-empty\s*\{[^}]*min-height:0/);
  assert.match(css, /\.id-profile-activity-empty\s*\{[^}]*grid-template-columns:25px minmax\(0,1fr\)/);
});

test("account navigation uses thin separators rather than oversized menu cards", async () => {
  const css = await read("site/assets/shared-layout.css");
  assert.match(css, /body\.of-account-page \.of-global-nav \.of-menu-item[\s\S]*?border-bottom:1px solid/);
  assert.match(css, /body\.of-account-page \.of-global-nav \.of-menu-item[\s\S]*?border-radius:0/);
  assert.match(css, /body\.of-account-page \.of-global-nav \.of-menu-item[\s\S]*?box-shadow:none/);
});

test("settings category and preference rows are line-separated and unboxed", async () => {
  const css = await read("site/assets/shared-layout.css");
  assert.match(css, /body\.of-account-page \.of-settings-category[\s\S]*?border-bottom:1px solid/);
  assert.match(css, /body\.of-account-page \.of-settings-category[\s\S]*?background:transparent/);
  assert.match(css, /body\.of-account-page \.of-setting-toggle[\s\S]*?border-bottom:1px solid/);
  assert.match(css, /body\.of-account-page \.of-setting-toggle[\s\S]*?border-radius:0/);
});


test("account menu pins the new Settings action and routes into its full-screen view", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  assert.match(js, /class="of-menu-settings"[^>]*data-open-settings/);
  assert.ok(js.includes("of-account-settings-screen"));
  assert.match(js, /openAccountScreen\(accountSettingsScreen,trigger\)/);
  assert.match(css, /\.of-global-nav \.of-menu-bottom\{[^}]*flex:0 0 auto/);
  assert.match(css, /\.of-global-nav \.of-menu-bottom \.of-menu-settings\{[^}]*height:60px/);
});

test("theme tree ornament stays compact and inside the theme control", async () => {
  const css = await read("site/assets/shared-layout.css");
  assert.match(css, /\.of-theme-ornament\{[^}]*right:7px;bottom:6px;width:10px;height:12px/);
  assert.match(css, /\.of-theme-ornament\{[^}]*pointer-events:none/);
});

test("profile stats and achievements have clear dividers while activity ends at its copy", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-profile-stats\{[^}]*border-bottom:1px solid #2E313A/);
  assert.match(css, /\.id-showcase-achievements\{[^}]*border-bottom:1px solid #2E313A/);
  assert.match(css, /\.id-showcase-activity\{[^}]*padding-bottom:0/);
  assert.match(css, /\.id-profile-activity-empty\{[^}]*padding:0/);
});


test("account hamburger menu is grouped and uses the requested row and icon scale", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  for (const label of ["HESAP", "KEŞFET", "STÜDYO", "Oyuncu Hesabı", "Profilini ve oyun kimliğini yönet", "Geliştirme Günlüğü", "Yeni notlar ve gelişmeler", "Ochre Foundry · Ochre ID"]) assert.ok(js.includes(label), label);
  assert.match(js, /data-open-founder/);
  assert.match(css, /\.of-global-nav \.of-menu-item,[\s\S]*?height:60px!important/);
  assert.match(css, /\.of-global-nav \.of-menu-item>svg,[\s\S]*?width:36px!important;height:36px!important/);
  assert.match(css, /\.of-global-nav \.of-menu-copy strong[\s\S]*?font-size:15px!important/);
  assert.match(css, /\.of-global-nav \.of-menu-copy small[\s\S]*?font-size:12px!important/);
});

test("Settings opens as a separate screen, returns to the menu, and reads the real player ID", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  assert.ok(js.includes("of-account-settings-screen"));
  assert.match(js, /data-account-back/);
  assert.match(js, /querySelector\("#player-id"\)/);
  assert.match(js, /querySelector\("#sign-out"\)\?\.click\(\)/);
  assert.ok(js.includes("?tab=security"));
  assert.ok(js.includes("data-pref-toggle"));
  assert.ok(js.includes("sounds"));
  assert.match(js, /data-account-theme/);
  assert.match(css, /\.of-account-screen\[hidden\]\{display:none!important\}/);
  assert.match(css, /\.of-account-screen\{[\s\S]*?z-index:1600!important/);
  assert.match(css, /of-account-screen-open #of-site-header\{z-index:2100!important\}/);
});

test("Founder screen and team placeholders contain no invented person or portrait", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  const start = js.indexOf("of-account-founder-screen");
  const end = js.indexOf("const menu=mount.querySelector", start);
  const founder = js.slice(start, end);
  for (const label of ["Kurucu", "Kurucu ve yaratıcı ekip", "Ochre Foundry Kurucusu", "Tanıtım yazısı buraya gelecek.", "1", "2026", "Ekip", "Geliştirme", "Tasarım", "Müzik ve Ses", "Ekip tanıtımı yakında.", "Ekip üyeleri tanıtıldığında burada görünür."]) assert.ok(founder.includes(label), label);
  assert.doesNotMatch(founder, /<img\b|Ufuk Yusuf|Bükük/);
  assert.match(js, /openAccountScreen\(accountFounderScreen,event\.currentTarget\)/);
  assert.match(js, /closeAccountScreen\(true\)/);
  assert.match(css, /\.of-founder-avatar[\s\S]*?width:80px!important;height:80px!important/);
  assert.match(css, /\.of-founder-team-avatar[\s\S]*?width:44px!important;height:44px!important/);
});


test("account menu places Settings and footer after Contact in the scroll flow above the bottom navigation", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  const menuStart = js.indexOf("const accountNav=");
  const menuEnd = js.indexOf(";\nconst nav=", menuStart);
  const menu = js.slice(menuStart, menuEnd);
  assert.doesNotMatch(menu, /of-menu-bottom/);
  assert.ok(menu.indexOf('of-menu-contact') < menu.indexOf('class="of-menu-settings"'));
  assert.ok(menu.indexOf('class="of-menu-settings"') < menu.indexOf('class="of-menu-footer"'));
  assert.match(menu, /class="of-menu-scroll"[\s\S]*class="of-menu-settings"/);
  assert.match(css, /of-menu-open #of-site-header\{z-index:2200!important/);
  assert.match(css, /of-menu-open \.of-global-nav\{z-index:2201!important/);
  assert.match(css, /\.of-global-nav \.of-menu-scroll\{[\s\S]*?overflow-y:auto!important/);
  assert.match(css, /\.of-global-nav \.of-menu-scroll\{[\s\S]*?touch-action:pan-y!important/);
  assert.match(css, /\.of-global-nav \.of-menu-scroll\{[\s\S]*?padding-bottom:96px!important/);
  assert.match(css, /\.of-global-nav \.of-menu-scroll>\.of-menu-settings\{[\s\S]*?margin-top:0!important/);
  assert.doesNotMatch(css, /\.of-global-nav \.of-menu-settings\{[^}]*margin-top:auto/);
});
