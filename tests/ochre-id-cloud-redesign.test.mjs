import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../site/account/index.html", import.meta.url), "utf8");
const js = readFileSync(new URL("../site/assets/ochre-id-redesign.js", import.meta.url), "utf8");
const authJs = readFileSync(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../site/assets/ochre-id-aaa.css", import.meta.url), "utf8");

test("Cloud panel keeps its compact heading and storage summary", () => {
  assert.match(js, /id-cloud-heading-copy/);
  assert.match(js, /Kayıtların Ochre ID ile eşleşir\./);
  assert.match(js, /id-cloud-count/);
  assert.match(js, /id-storage-icon/);
  assert.match(js, /make\("strong","","Depolama"\)/);
  assert.match(js, /make\("p","","Henüz kayıt yok"\)/);
  assert.match(js, /make\("strong","id-storage-used","0 MB"\)/);
});

test("Cloud segments are div role-buttons with exact inline geometry and colors", () => {
  assert.match(js, /const segments=make\("div","id-cloud-segments"\)/);
  assert.match(js, /const savesTab=make\("div","","Kayıtlar"\)/);
  assert.match(js, /const platformsTab=make\("div","","Platformlar"\)/);
  assert.match(js, /setAttribute\("role","button"\)/);
  assert.match(js, /setAttribute\("tabindex","0"\)/);
  assert.match(js, /borderRadius:"999px",height:"34px",padding:"0 16px",fontSize:"13px"/);
  assert.match(js, /display:"inline-flex",alignItems:"center"/);
  assert.match(js, /background:active\?"#D9A441":"#20232A",color:active\?"#101014":"#96969E"/);
  assert.match(css, /#cloud-panel .id-cloud-segments\{[\s\S]*?gap:8px!important/);
});

test("Cloud segments change only active state and retain keyboard activation", () => {
  assert.doesNotMatch(js, /savesList\.hidden\s*=/);
  assert.doesNotMatch(js, /connections\.hidden\s*=/);
  assert.doesNotMatch(js, /platformHeading\.hidden\s*=/);
  assert.match(js, /savesTab\.setAttribute\("aria-pressed",String\(!showPlatforms\)\)/);
  assert.match(js, /platformsTab\.setAttribute\("aria-pressed",String\(showPlatforms\)\)/);
  assert.match(js, /styleCloudSegment\(savesTab,!showPlatforms\)/);
  assert.match(js, /addEventListener\("click"/);
  assert.match(js, /addEventListener\("keydown"/);
  assert.match(js, /event\.key==="Enter"\|\|event\.key===" "/);
});

test("Cloud panel is unboxed on #101014 with 20px horizontal padding", () => {
  assert.match(css, /#cloud-panel\{padding:0 20px 28px!important;border:0!important;border-radius:0!important;background:#101014!important;box-shadow:none!important\}/);
  assert.match(css, /#cloud-panel #cloud-section[\s\S]*?background:transparent!important/);
});

test("Cloud subtitle and sync metadata use muted 13px text on one two-ended row", () => {
  assert.match(css, /#cloud-panel .id-cloud-subtitle\{[\s\S]*?color:#96969E!important;font-size:13px!important/);
  assert.match(css, /#cloud-panel .id-storage-meta\{[\s\S]*?justify-content:space-between!important/);
  assert.match(css, /#cloud-panel #id-storage-latest,[\s\S]*?#id-storage-sync\{[\s\S]*?color:#96969E!important;font-size:13px!important/);
  assert.match(js, /Son eşitleme: —/);
  assert.match(js, /Eşitleme kapalı/);
});

test("Cloud save empty state and platform section remain intact", () => {
  assert.match(js, /Henüz bulut kaydı yok\./);
  assert.match(js, /Desteklenen oyunların kayıtları burada görünür\./);
  assert.match(js, /id-cloud-empty-icon/);
  assert.match(js, /id-cloud-game-row/);
  assert.match(js, /Kokvara Oath/);
  assert.match(js, /id-cloud-platform-heading/);
  assert.match(js, /id-cloud-platform-stat/);
  assert.match(authJs, /id-cloud-platform-icon/);
  assert.match(authJs, /id-cloud-connect-disabled/);
});

test("Only Cloud asset cache keys are refreshed", () => {
  assert.match(html, /ochre-id-redesign\.js\?v=20270102-cloud-platforms-3/);
  assert.match(html, /ochre-id-aaa\.css\?v=20270102-cloud-platforms-2/);
});


test("Cloud segments keep save and platform rows visible and only scroll to the selected section", () => {
  assert.match(js, /if\(connections\)gameSection\.append\(connections\);/);
  assert.doesNotMatch(js, /platformHeading\.hidden\s*=/);
  assert.doesNotMatch(js, /connections\.hidden\s*=/);
  assert.doesNotMatch(js, /savesList\.hidden\s*=/);
  assert.doesNotMatch(js, /saveHeading\.hidden\s*=/);
  assert.doesNotMatch(js, /gameRow\.hidden\s*=/);
  assert.match(js, /if\(showPlatforms&&connections\)connections\.scrollIntoView\([\s\S]*?block:"start"/);
  assert.match(js, /else savesList\.scrollIntoView\([\s\S]*?block:"start"/);
  assert.match(js, /Bağlı Platformlar/);
  assert.match(authJs, /label: "Steam", platform: "PC"/);
  assert.match(authJs, /label: "Google Play", platform: "Android"/);
  assert.match(authJs, /Bağlı değil/);
  assert.match(authJs, /id-cloud-connect-disabled/);
  assert.match(js, /Bağlantılar sunucu doğrulamasından sonra etkin görünür\./);
});

test("Cloud statistics use a four-column row with a top divider", () => {
  assert.match(js, /\["saves","0","Kayıt","Saves"\]/);
  assert.match(js, /\["storage","0 MB","Depolama","Storage"\]/);
  assert.match(js, /\["platforms","0\/2","Platform","Platforms"\]/);
  assert.match(js, /\["sync","—","Eşitleme","Sync"\]/);
  assert.match(css, /grid-template-columns:repeat/);
  assert.match(css, /border-top:1px solid/);
  assert.match(css, /\.id-cloud-stat-item strong\{[\s\S]*?font-size:15px!important/);
  assert.match(css, /\.id-cloud-stat-item span\{[\s\S]*?font-size:11px!important/);
});

test("Cloud platform rows retain the requested icon, labels and disabled controls", () => {
  assert.match(authJs, /label: "Steam", platform: "PC"/);
  assert.match(authJs, /label: "Google Play", platform: "Android"/);
  assert.match(authJs, /id-cloud-platform-icon/);
  assert.match(authJs, /id-cloud-connect-disabled/);
  assert.match(css, /#platform-accounts-list \.connection-row\{[\s\S]*?grid-template-columns:40px minmax\(0,1fr\) auto auto/);
  assert.match(css, /\.id-cloud-platform-icon\{[\s\S]*?width:40px!important;height:40px!important/);
});


test("Cloud platform heading is explicitly rendered in the redesign script", () => {
  assert.match(js, /make\("h3","","Bağlı Platformlar"\)/);
});

test("Cloud statistics strip is an explicit four-column grid", () => {
  assert.match(css, /#cloud-panel .id-cloud-stat-strip\{[\s\S]*?display:grid!important;grid-template-columns:repeat\(4,1fr\)!important/);
});

test("Cloud segments use an eight-pixel computed CSS gap", () => {
  assert.match(css, /#cloud-panel .id-cloud-segments\{[\s\S]*?gap:8px!important/);
});

test("Cloud subtitle uses exact muted typography", () => {
  assert.match(css, /#cloud-panel .id-cloud-subtitle\{[\s\S]*?color:#96969E!important;font-size:13px!important/);
});

test("Cloud sync metadata is aligned to opposite ends", () => {
  assert.match(css, /#cloud-panel .id-storage-meta\{[\s\S]*?justify-content:space-between!important/);
});

test("Account status toast is a compact non-blocking pill and expires after three seconds", () => {
  assert.match(css, /\.id-status-toast\{[\s\S]*?width:max-content[\s\S]*?max-width:calc\(100% - 32px\)[\s\S]*?border-radius:999px[\s\S]*?pointer-events:none/);
  assert.match(js, /setTimeout\(\(\)=>dash\.classList\.remove\("is-visible"\),3000\)/);
});


test("Cloud CSS selectors target generated classes rather than nonexistent IDs", () => {
  assert.match(css, /#cloud-panel \.id-cloud-segments\{/);
  assert.match(css, /#cloud-panel \.id-cloud-subtitle\{/);
  assert.match(css, /#cloud-panel \.id-storage-meta\{/);
  assert.match(css, /#cloud-panel \.id-cloud-stat-strip\{/);
  assert.doesNotMatch(css, /#cloud-panel #id-cloud-segments\{/);
  assert.doesNotMatch(css, /#cloud-panel #id-cloud-subtitle\{/);
  assert.doesNotMatch(css, /#cloud-panel #id-storage-meta\{/);
  assert.doesNotMatch(css, /#cloud-panel #id-cloud-stat-strip\{/);
});

test("Cloud statistics update queries use the generated item classes", () => {
  assert.match(js, /\.id-cloud-stat-saves strong/);
  assert.match(js, /\.id-cloud-stat-storage strong/);
  assert.match(js, /\.id-cloud-stat-platforms strong/);
  assert.match(js, /\.id-cloud-stat-sync strong/);
});

test("Cloud platform heading and connections stay visible in every segment", () => {
  assert.match(js, /gameSection\.insertBefore\(platformHeading,connections\|\|null\)/);
  assert.doesNotMatch(js, /platformHeading\.hidden\s*=/);
  assert.doesNotMatch(js, /connections\.hidden\s*=/);
  assert.match(js, /if\(showPlatforms&&connections\)connections\.scrollIntoView/);
});


test("Cloud statistic typography remains 15px and 11px at mobile widths", () => {
  assert.match(css, /\.id-cloud-stat-item strong\{[\s\S]*?font-size:15px!important/);
  assert.match(css, /\.id-cloud-stat-item span\{[\s\S]*?font-size:11px!important/);
  assert.doesNotMatch(css, /\.id-cloud-stat-item strong\{font-size:14px!important/);
  assert.doesNotMatch(css, /\.id-cloud-stat-item span\{font-size:10px!important/);
});


test("Cloud platform status and connect pills stay on one row at all mobile widths", () => {
  assert.match(css, /#platform-accounts-list \.connection-row\{[\s\S]*?grid-template-columns:40px minmax\(0,1fr\) auto auto!important/);
  assert.match(css, /#cloud-panel \.connection-state,[\s\S]*?height:30px!important[\s\S]*?font-size:12px!important[\s\S]*?letter-spacing:normal!important/);
  assert.match(css, /#cloud-panel \.id-cloud-connect-disabled\{[\s\S]*?height:30px!important[\s\S]*?font-size:12px!important[\s\S]*?letter-spacing:normal!important/);
  assert.match(css, /#cloud-panel \.id-cloud-connect-disabled\{[\s\S]*?grid-column:auto!important/);
});

test("Account notification pill is centered just above the mobile navigation", () => {
  assert.match(css, /\.of-account-page \.id-status-toast\{[\s\S]*?left:50%[\s\S]*?bottom:calc\(72px \+ env\(safe-area-inset-bottom\)\)[\s\S]*?font-size:13px!important/);
  assert.match(css, /\.of-account-page \.id-status-toast\{[\s\S]*?pointer-events:none!important/);
});
