import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("profile matches the supplied compact Ochre Passport reference", async () => {
  const css = await read("site/assets/ochre-id-redesign.css");
  const ui = await read("site/assets/ochre-id-redesign.js");
  assert.match(css, /#profile-panel/);
  assert.match(css, /data-panel="profile"/);
  assert.match(css, /id-profile-banner/);
  assert.match(css, /id-avatar-button/);
  assert.match(css, /id-player-id-row/);
  assert.match(css, /id-stat-grid/);
  assert.match(css, /id-level-section/);
  assert.match(css, /id-profile-rows/);
  assert.match(css, /border-radius:1[46]px/);
  assert.match(css.slice(css.lastIndexOf("/* Ochre Passport profile")), /id-mobile-nav[^\{]*\{[^}]*position:sticky/);
  assert.match(ui, /passport\.append\(mobile\)/);
  assert.doesNotMatch(css.slice(css.lastIndexOf("/* Ochre Passport profile")), /id-mobile-nav[^\{]*\{[^}]*position:fixed/);
});

test("profile keeps truthful data and preserves independent account tabs", async () => {
  const ui = await read("site/assets/ochre-id-redesign.js");
  assert.match(ui, /value\.textContent="—"/);
  assert.match(ui, /makeRow\("ochre-play","Ochre Play"/);
  assert.match(ui, /makeRow\("ochre-cloud","Ochre Cloud"/);
  for (const key of ["security", "games", "friends", "cloud"]) {
    assert.match(ui, new RegExp('"' + key + '"'));
  }
});
