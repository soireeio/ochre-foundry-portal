import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("Security tab follows the supplied compact Ochre palette and dashboard hierarchy", async () => {
  const html = await read("site/account/index.html");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(html, /id="security-dashboard"/);
  assert.match(html, /id="security-score-ring"/);
  assert.match(html, /id="security-score-value"/);
  assert.match(html, /Korunuyor/);
  assert.match(html, /Aktif Oturum/);
  assert.match(html, /Küçük Sayılar/);\n  assert.match(html, /security-protection-summary/);\n  assert.match(html, /id="security-protection-count">—\\/5/);
  const panelOrder = ["security-breakdown-section", "security-login-activity", "security-protection-coverage", "security-device-distribution", "security-small-metrics", "security-alert-summary", "security-controls-title", "security-sessions-title", "security-recent-title", "security-connected-title"];
  const panelPositions = panelOrder.map(token => html.indexOf(token));
  assert.ok(panelPositions.every((position, index) => position >= 0 && (index === 0 || position > panelPositions[index - 1])), "Security panels must follow the supplied order");
  assert.match(html, /Son Giriş/);
  assert.match(html, /Uyarı/);
  for (const color of ["#101014", "#18181C", "#D9A441", "#EDEDEF", "#96969E", "#35B350", "#F85149"]) {
    assert.ok(css.toLowerCase().includes(color.toLowerCase()), "Missing security palette color " + color);
  }
});

test("Security metrics are data-bound and unsupported telemetry is not fabricated", async () => {
  const html = await read("site/account/index.html");
  const js = await read("site/assets/ochre-id-redesign.js");
  for (const label of ["Parola Gücü", "İki Adımlı Doğrulama", "Kurtarma Hazırlığı", "Oturum Güvenliği", "Giriş etkinliği", "Koruma kapsamı", "Cihaz dağılımı", "Parola Yaşı", "Son İhlal Taraması", "Başarısız Giriş", "Engellenen Deneme"]) {
    assert.ok(html.includes(label), "Missing security metric label: " + label);
  }
  assert.match(js, /ochre-security-telemetry/);
  assert.match(html, /Giriş geçmişi verisi henüz bulunmuyor/);
  assert.match(html, /Cihaz geçmişi verisi henüz bulunmuyor/);
  assert.match(html, /Uyarı geçmişi verisi henüz bulunmuyor/);
  assert.doesNotMatch(html, /id="security-(?:login-activity|device-distribution|alert-summary)"[^>]*hidden/);
  assert.match(js, /lastSignInAt/);
  assert.match(js, /data\.assuranceLevel/);
  assert.doesNotMatch(js, /activeDeviceCount|failedLoginCount|blockedAttemptCount|suspiciousLocation|loginHistory|deviceDistribution/i);
});

test("Security actions reuse existing handlers and keep unsupported destructive actions unavailable", async () => {
  const html = await read("site/account/index.html");
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(html, /id="mfa-enroll"/);
  assert.match(html, /id="recovery-codes-generate"/);
  assert.match(html, /id="game-password-form"/);
  assert.match(html, /id="sign-out-others"/);
  assert.match(html, /Hesabı Dondur/);
  assert.match(html, /Hesabı Sil/);
  assert.match(js, /id-security-focus-mfa/);
  assert.match(js, /sign-out-others/);
  assert.match(html, /security-login-activity/);
});

test("Security layout uses separated rows, pill actions, fixed mobile navigation and compact spacing", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /#security-panel[^}]*--security-bg:#101014/i);
  assert.match(css, /security-control-row/);
  assert.match(css, /security-action-pill/);
  assert.match(css, /security-danger-row/);
  assert.match(css, /padding-inline:20px/);
  assert.match(css, /border-radius:999px/);\n  assert.match(css, /security-protection-item/);\n  assert.match(css, /security-login-chart/);\n  assert.match(css, /grid-template-columns:repeat\\(2,minmax\\(0,1fr\\)\\)/);
  assert.match(css, /\.of-account-page \.id-mobile-nav\{[\s\S]*?position:fixed/);
});
