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


test("account menu pins a working Settings action at the bottom", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  assert.match(js, /class="of-menu-settings"[^>]*data-open-settings/);
  assert.match(js, /data-tr="Ayarlar" data-en="Settings"/);
  assert.match(css, /\.of-global-nav \.of-menu-settings\{[^}]*margin-top:auto/);
  assert.match(js, /closest\("#"\+globalNavId\)\?menu:activeSettingsTrigger/);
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
