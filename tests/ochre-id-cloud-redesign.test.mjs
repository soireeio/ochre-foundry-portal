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
  assert.match(css, /#id-cloud-segments [data-cloud-segment][\s\S]*?height:34px/);
  assert.match(css, /#id-cloud-segments [data-cloud-segment]\.is-active[\s\S]*?color:var\(--cloud-accent\)/);
});

test("Cloud styling is isolated and uses system sans typography", () => {
  assert.match(css, /\.of-account-page #cloud-panel/);
  assert.match(css, /#cloud-panel \*\{font-family:system-ui/);
  assert.doesNotMatch(css, /#cloud-panel[^}]*font-family:[^;}]*(Georgia|Times New Roman)/i);
  assert.match(html, /ochre-id-aaa\.css\?v=20270102-cloud-tab-4/);
  assert.match(html, /ochre-id-redesign\\.js\\?v=20270102-profile-deeplink-1/);
});

test("Cloud segments are separated round pills with a solid gold active state", () => {
  assert.match(css, /#cloud-panel #id-cloud-segments\{display:flex!important;[\s\S]*?gap:8px/);
  assert.match(css, /#cloud-panel #id-cloud-segments [data-cloud-segment]\{[\s\S]*?height:34px[\s\S]*?border-radius:999px!important/);
  assert.match(css, /#cloud-panel #id-cloud-segments [data-cloud-segment]\{[\s\S]*?background:#18181C!important;color:#96969E!important/);
  assert.match(css, /#cloud-panel #id-cloud-segments [data-cloud-segment]\.is-active\{[\s\S]*?background:#D9A441!important;color:#17130a!important/);
});

test("Cloud save area has a single custom empty state and an honest upcoming game row", () => {
  assert.match(js, /id-cloud-save-heading/);
  assert.match(js, /id-cloud-save-count/);
  assert.match(js, /Henüz bulut kaydı yok\./);
  assert.match(js, /savesList\.children\.length!==1\|\|savesList\.firstElementChild!==empty\)savesList\.replaceChildren\(empty\)/);
  assert.match(js, /Desteklenen oyunların kayıtları burada görünür\./);
  assert.match(js, /id-cloud-empty-icon/);
  assert.match(js, /id-cloud-game-row/);
  assert.match(js, /Kokvara Oath/);
  assert.match(js, /Bulut kaydı yakında/);
  assert.match(js, /id-cloud-game-lock/);
  assert.match(js, /Yakında/);
  assert.match(css, /id-cloud-empty-state[\s\S]*?border:1px dashed/);
  assert.match(css, /id-cloud-game-cover[\s\S]*?44px/);
  assert.match(css, /id-cloud-coming-pill[\s\S]*?border-radius:999px/);
});


test("Cloud pill buttons reset inherited styles and use the exact requested geometry and colors", () => {
  assert.match(css, /#cloud-panel #id-cloud-segments>button\[data-cloud-segment\][\s\S]*?all:unset!important[\s\S]*?border-radius:999px!important[\s\S]*?height:34px!important/);
  assert.match(css, /#cloud-panel #id-cloud-segments>button\[data-cloud-segment\][\s\S]*?background:#20232A!important;color:#96969E!important/);
  assert.match(css, /#cloud-panel #id-cloud-segments>button\[data-cloud-segment\]\.is-active[\s\S]*?background:#D9A441!important;color:#17130A!important/);
});

test("Cloud platform panel includes scroll navigation and four statistics", () => {
  assert.match(js, /id-cloud-platform-heading/);
  assert.match(js, /id-cloud-platform-stat/);
  assert.match(js, /connections\.scrollIntoView\(\{behavior:motionOK\?"smooth":"auto",block:"start"\}\)/);
  assert.match(js, /id-cloud-stat-strip/);
  assert.match(js, /id-cloud-stat-saves/);
  assert.match(js, /id-cloud-stat-storage/);
  assert.match(js, /id-cloud-stat-platforms/);
  assert.match(js, /id-cloud-stat-sync/);
  assert.match(js, /cloud\.append\(statStrip\)/);
  assert.match(js, /id-cloud-platform-icon/);
  assert.match(js, /id-cloud-connect-disabled/);
  assert.match(js, /row\.dataset\.connected=account\?"true":"false"/);
});

test("Cloud segments use isolated div role-buttons with exact inline styles and keyboard activation", () => {
  assert.match(js, /make\("div","","Kayıtlar"\)/);
  assert.match(js, /setAttribute\("role","button"\)/);
  assert.match(js, /setAttribute\("tabindex","0"\)/);
  assert.match(js, /borderRadius:\s*"999px"/);
  assert.match(js, /height:\s*"34px"/);
  assert.match(js, /padding:\s*"0 16px"/);
  assert.match(js, /fontSize:\s*"13px"/);
  assert.match(js, /display:\s*"inline-flex"/);
  assert.match(js, /alignItems:\s*"center"/);
  assert.match(js, /background:\s*active\?"#D9A441":"#20232A"/);
  assert.match(js, /color:\s*active\?"#101014":"#96969E"/);
  assert.match(js, /background:\s*active\?"#D9A441":"#20232A"/);
  assert.match(js, /color:\s*active\?"#101014":"#96969E"/);
  assert.match(js, /addEventListener\("keydown"/);
});

test("Cloud surface is unboxed on the page background with exact muted metadata", () => {
  assert.match(css, /#cloud-panel[^}]*padding:0 20px/);
  assert.match(css, /#cloud-panel[^}]*background:#101014/);
  assert.match(css, /#id-cloud-subtitle[^}]*color:#96969E[^}]*font-size:13px/);
  assert.match(css, /#id-storage-meta[^}]*justify-content:space-between/);
});
