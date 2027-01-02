import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("account deep links select the requested tab instead of always opening Profile", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(js, /URLSearchParams\(window\.location\.search\)/);
  assert.match(js, /requestedTab/);
  assert.match(js, /activate\(initialTab\)/);
});

test("profile editor stays inside its dialog and is not moved back into the profile panel", async () => {
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.doesNotMatch(js, /if\(profileForm\)profile\.append\(profileForm\)/);
  assert.match(js, /profile\.append\(profileHeader,profileForm,showcase\)/);
});

test("profile mobile layout targets the generated header class and normal document flow", async () => {
  const css = await read("site/assets/ochre-id-redesign.css");
  assert.match(css, /#profile-panel \.id-profile-header\s*\{[^}]*position:relative/);
  assert.doesNotMatch(css, /#profile-panel #id-profile-header/);
  assert.match(css, /#profile-panel #profile-form\s*\{[^}]*position:relative/);
  assert.match(css, /@media\(max-width:760px\)[\s\S]*?#profile-panel #profile-form/);
});
