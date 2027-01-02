import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../site/account/index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../site/assets/ochre-id-redesign.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../site/assets/ochre-id-aaa.css", import.meta.url), "utf8");

test("Cloud panel has a compact Ochre ID heading and count", () => {
  assert.match(js, /id-cloud-heading-copy/);
  assert.match(js, /Kayıtların Ochre ID ile eşleşir\./);
  assert.match(js, /id-cloud-count/);
  assert.match(css, /#cloud-panel>\.id-panel-heading h2[\s\S]*?font-size:24px!important/);
  assert.match(css, /#id-cloud-subtitle[\s\S]*?font-size:13px!important/);
});

test("Cloud storage summary uses the requested icon, labels and empty state", () => {
  assert.match(js, /id-storage-icon/);
  assert.match(js, /make\("strong","","Depolama"\)/);
  assert.match(js, /make\("p","","Henüz kayıt yok"\)/);
  assert.match(js, /make\("strong","id-storage-used","0 MB"\)/);
  assert.match(js, /Son eşitleme: —/);
  assert.match(js, /Eşitleme kapalı/);
  assert.match(css, /id-storage-icon[\s\S]*?44px/);
  assert.match(css, /id-storage-track[\s\S]*?background:#34343A/);
});

test("Cloud segments toggle real save and connected-platform content", () => {
  assert.match(js, /savesTab\.dataset\.cloudSegment="saves"/);
  assert.match(js, /platformsTab\.dataset\.cloudSegment="platforms"/);
  assert.match(js, /savesList\.hidden=showPlatforms/);
  assert.match(js, /if\(connections\)connections\.hidden=!showPlatforms/);
  assert.match(css, /#id-cloud-segments button[\s\S]*?height:34px/);
  assert.match(css, /#id-cloud-segments button\.is-active[\s\S]*?color:var\(--cloud-accent\)/);
});

test("Cloud styling is isolated and uses system sans typography", () => {
  assert.match(css, /\.of-account-page #cloud-panel/);
  assert.match(css, /#cloud-panel \*\{font-family:system-ui/);
  assert.doesNotMatch(css, /#cloud-panel[^}]*font-family:[^;}]*(Georgia|Times New Roman)/i);
  assert.match(html, /ochre-id-aaa\.css\?v=20270102-cloud-tab-1/);
  assert.match(html, /ochre-id-redesign\.js\?v=20270102-cloud-tab-1/);
});
