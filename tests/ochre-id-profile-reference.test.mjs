import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("Ochre Passport fills the viewport and keeps mobile navigation fixed to the screen", async () => {
  const css = await read("site/assets/ochre-id-redesign.css");
  const ui = await read("site/assets/ochre-id-redesign.js");
  const html = await read("site/account/index.html");
  assert.match(css, /account-layout:has\(#passport-panel:not\(\[hidden\]\)\)/);
  assert.match(css, /#passport-panel:not\(\[hidden\]\)\{[^}]*width:100%/);
  assert.match(css, /\.id-mobile-nav\{[^}]*position:fixed/);
  assert.match(ui, /document\.body\.append\(mobile\)/);
  assert.doesNotMatch(ui, /passport\.append\(mobile\)/);
  assert.match(css, /id-profile-banner/);
  assert.match(css, /id-avatar-button/);
  assert.match(css, /id-player-id-row/);
  assert.match(css, /id-stat-grid/);
  assert.match(css, /id-level-section/);
  assert.match(css, /id-profile-rows/);
  assert.match(html, /ochre-id-redesign\.css\?v=20261231-profile-11/);
});

test("all five tabs have distinct reference-led layouts without fabricated data", async () => {
  const css = await read("site/assets/ochre-id-redesign.css");
  const ui = await read("site/assets/ochre-id-redesign.js");
  for (const id of ["security-panel", "games-panel", "friends-panel", "cloud-panel"]) {
    assert.match(ui, new RegExp('"' + id + '"'));
    assert.match(css, new RegExp("#" + id));
  }
  assert.match(css, /id-security-overview/);
  assert.match(css, /id-recent-shelf/);
  assert.match(css, /friend-card/);
  assert.match(css, /id-storage-overview/);
  assert.match(ui, /value\.textContent="—"/);
  assert.match(ui, /makeRow\("ochre-play","Ochre Play"/);
  assert.match(ui, /makeRow\("ochre-cloud","Ochre Cloud"/);
});
