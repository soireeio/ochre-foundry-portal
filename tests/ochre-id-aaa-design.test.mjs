import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("handoff stylesheet is loaded after the account structure and uses a fresh cache key", async () => {
  const html = await read("site/account/index.html");
  const redesignIndex = html.indexOf("ochre-id-redesign.css");
  const aaaIndex = html.indexOf("ochre-id-aaa.css");
  assert.ok(redesignIndex >= 0 && aaaIndex > redesignIndex);
  assert.match(html, /ochre-id-aaa\.css\?v=20270101-games-rebuild-1/);
});

test("desktop account tabs are horizontal, non-sticky and centered", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-tab-nav\s*\{[^}]*justify-content:center/);
  assert.match(css, /@media\(min-width:761px\)[\s\S]*?\.id-tab-nav\{position:static;flex-direction:row\}/);
  assert.doesNotMatch(css, /\.id-tab-nav\s*\{[^}]*position:sticky/);
});

test("profile geometry follows the reference and every tab has its own panel", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  for (const id of ["profile-panel","security-panel","games-panel","friends-panel","cloud-panel"]) {
    assert.ok(css.includes("#" + id), "Missing tab styling: " + id);
  }
  assert.match(css, /#profile-panel \.id-profile-hero\{[^}]*display:block/);
  assert.match(css, /#profile-panel \.id-profile-hero\{[^}]*box-sizing:border-box/);
  assert.match(css, /#profile-panel \.id-player-id-row\{[^}]*flex-wrap:nowrap/);
  assert.match(css, /#profile-panel \.id-stat-grid\{[^}]*grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /#profile-panel>\.id-panel-heading\{display:none\}/);
});

test("all account controls and content use predictable border-box sizing", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.of-account-page,\.of-account-page \*\{box-sizing:border-box\}/);
  assert.match(css, /overflow-x:clip/);
  assert.match(css, /min-width:320px/);
});

test("mobile navigation is fixed, safe-area aware and leaves content clearance", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.of-account-page \.id-mobile-nav\{[\s\S]*?position:fixed/);
  assert.match(css, /grid-template-columns:repeat\(5,minmax\(0,1fr\)\)/);
  assert.match(css, /padding:16px 14px calc\(88px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /bottom:calc\(72px \+ env\(safe-area-inset-bottom\)\)/);
});

test("avatar selection is a separate full-screen mobile sheet with 12-icon grid support", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const ui = await read("site/assets/ochre-id-redesign.js");
  assert.match(css, /\.id-avatar-modal\{[\s\S]*?position:fixed/);
  assert.match(css, /\.id-avatar-grid\{display:grid;grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /\.id-avatar-sheet\{[\s\S]*?width:min\(520px,100%\)/);
  assert.match(ui, /\[\[\"fox\",\"Tilki\"\]/);
  assert.match(ui, /\[\"compass\",\"Pusula\"\]/);
});

test("the five-tab workspace and existing authentication code remain in place", async () => {
  const ui = await read("site/assets/ochre-id-redesign.js");
  const html = await read("site/account/index.html");
  for (const key of ["profile","security","games","friends","cloud"]) assert.ok(ui.includes('"'+key+'"'));
  assert.match(html, /id=\"auth-panel\"/);
  assert.match(html, /id=\"passport-panel\"/);
  assert.match(ui, /document\.body\.append\(mobile\)/);
});
