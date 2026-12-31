import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("all five account tabs use short, compositor-friendly entrance motion", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /@keyframes idContentReveal/);
  assert.match(css, /animation:idContentReveal \.28s/);
  assert.match(css, /#profile-panel \.id-profile-hero/);
  assert.match(css, /#security-panel/);
  assert.match(css, /#games-panel/);
  assert.match(css, /#friends-panel/);
  assert.match(css, /#cloud-panel/);
});

test("motion does not run continuously or animate layout properties", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.doesNotMatch(css, /animation:[^;]*infinite/i);
  const reveal = css.match(/@keyframes idContentReveal\{([^}]+)\}/)?.[1] || "";
  assert.match(reveal, /opacity/);
  assert.match(reveal, /transform/);
  assert.doesNotMatch(reveal, /width|height|margin|padding|filter|box-shadow/);
});

test("reduced motion disables transitions and animation without hiding content", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /animation:none!important;transition:none!important/);
});
