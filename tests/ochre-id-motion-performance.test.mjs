import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("all five account tabs receive restrained entrance and interaction motion", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  for (const selector of [
    "#profile-panel .id-profile-hero",
    "#profile-panel .id-player-id-row",
    "#security-panel .passport-section",
    "#games-panel .game-card",
    "#friends-panel .friend-row",
    "#cloud-panel .save-card"
  ]) assert.ok(css.includes(selector), "Missing motion coverage for " + selector);
  assert.match(css, /@keyframes idContentReveal/);
  assert.match(css, /\.id-tab-button[^}]*transform/);
});

test("account motion uses compositor-friendly properties and never loops continuously", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const keyframes = [...css.matchAll(/@keyframes\s+[\w-]+\s*\{([^}]*(?:\}[^}]*)?)\}/g)].map(match => match[0]);
  assert.ok(keyframes.some(rule => rule.includes("idContentReveal")));
  for (const rule of keyframes) {
    assert.doesNotMatch(rule, /background-position|box-shadow|filter|width|height|margin|padding/);
    assert.match(rule, /opacity|transform/);
  }
  assert.doesNotMatch(css, /animation:[^;]*infinite/i);
});

test("mobile navigation and modal avoid expensive backdrop filters", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const nav = css.match(/\.id-mobile-nav\s*\{([^}]*)\}/)?.[1] || "";
  const modal = css.match(/\.id-game-backdrop\s*\{([^}]*)\}/)?.[1] || "";
  assert.doesNotMatch(nav + modal, /backdrop-filter\s*:/);
  assert.match(nav, /background:/);
});

test("reduced motion disables decorative movement without hiding content", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  const reduced = css.match(/@media\s*\(prefers-reduced-motion:\s*reduce\)\s*\{([\s\S]*?)\n\}/)?.[1] || "";
  assert.match(reduced, /animation:\s*none\s*!important/);
  assert.match(reduced, /transition:\s*none\s*!important/);
  assert.match(reduced, /transform:\s*none\s*!important/);
});
