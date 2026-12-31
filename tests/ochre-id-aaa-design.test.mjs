import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("AAA account skin is loaded after the structural redesign", async () => {
  const html = await read("site/account/index.html");
  const redesignIndex = html.indexOf("ochre-id-redesign.css");
  const aaaIndex = html.indexOf("ochre-id-aaa.css");
  assert.ok(redesignIndex >= 0 && aaaIndex > redesignIndex);
  assert.match(html, /ochre-id-aaa\.css\?v=20261231-aaa-1/);
});

test("desktop workspace is full-width with a clean vertical tab rail", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /account-layout:has\(#passport-panel:not\(\[hidden\]\)\)/);
  assert.match(css, /\.id-workspace-shell\{[^}]*grid-template-columns:minmax\(210px,240px\) minmax\(0,1fr\)/);
  assert.match(css, /\.id-tab-nav\{[^}]*flex-direction:column/);
  assert.match(css, /\.id-tab-button\[aria-selected=true\]/);
  assert.match(css, /#profile-panel \.id-profile-hero/);
});

test("all five account tabs use open, divider-led surfaces instead of cards", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  for (const selector of [
    "#security-panel", "#games-panel", "#friends-panel", "#cloud-panel",
    ".game-card", ".license-card", ".save-card", ".friend-row"
  ]) assert.ok(css.includes(selector), "Missing AAA styling for " + selector);
  assert.match(css, /\.game-card,\s*\n\.of-account-page #games-panel \.license-card/);
  assert.match(css, /border-radius:0/);
  assert.match(css, /border-bottom:1px solid/);
});

test("mobile navigation stays attached to the viewport and clears the safe area", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /\.id-mobile-nav\{[^}]*position:fixed/);
  assert.match(css, /bottom:0/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /@media\(max-width:760px\)/);
});

test("motion and keyboard focus remain accessible", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test("reference-led tab surfaces are built from real account records", async () => {
  const ui = await read("site/assets/ochre-id-redesign.js");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(ui, /id-game-search/);
  assert.match(ui, /id-recent-shelf/);
  assert.match(ui, /id-storage-overview/);
  assert.match(ui, /id-friends-active/);
  assert.match(ui, /id-friend-group-title/);
  assert.match(ui, /activity-list/);
  assert.match(ui, /friend-row/);
  assert.match(css, /#friends-panel \\.friend-row/);
  assert.match(css, /#games-panel \\.id-recent-card/);
  assert.match(css, /#cloud-panel \\.id-storage-overview/);
  assert.match(css, /#security-panel \\.id-security-overview/);
});

test("the changed interaction script has a fresh cache key", async () => {
  const html = await read("site/account/index.html");
  assert.match(html, /ochre-id-redesign\\.js\\?v=20261231-aaa-2/);
});
