import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = path => readFile(resolve(root, path), "utf8");

test("Security dashboard keeps the full requested hierarchy visible", async () => {
  const html = await read("site/account/index.html");
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(html, /id="security-dashboard"/);
  assert.match(html, /id="security-score-ring"/);
  assert.match(html, /id="security-score-value"/);
  assert.match(html, /id="security-next-step"/);
  assert.match(html, /id="security-posture-status"/);
  assert.match(html, /Korunuyor/);
  const panelOrder = [
    "security-breakdown-section", "security-login-activity", "security-protection-coverage",
    "security-device-distribution", "security-small-metrics", "security-alert-summary",
    "security-controls-title", "security-sessions-title", "security-recent-title",
    "security-connected-title"
  ];
  const panelPositions = panelOrder.map(token => html.indexOf(token));
  assert.ok(panelPositions.every((position, index) => position >= 0 && (index === 0 || position > panelPositions[index - 1])), "Security panels must follow the requested order");
  for (const id of ["security-login-activity", "security-device-distribution", "security-alert-summary"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
    assert.doesNotMatch(html, new RegExp('id="' + id + '"[^>]*hidden'));
  }
  for (const message of ["Giriş geçmişi verisi henüz bulunmuyor", "Cihaz geçmişi verisi henüz bulunmuyor", "Uyarı geçmişi verisi henüz bulunmuyor"]) {
    assert.ok(html.includes(message), "Missing honest empty state: " + message);
  }
  for (const color of ["#101014", "#18181C", "#D9A441", "#EDEDEF", "#96969E", "#35B350", "#F85149"]) {
    assert.ok(css.toLowerCase().includes(color.toLowerCase()), "Missing security palette color " + color);
  }
});

test("Security posture and next action are derived only from verifiable telemetry", async () => {
  const html = await read("site/account/index.html");
  const js = await read("site/assets/ochre-id-redesign.js");
  assert.match(js, /renderSecurityDashboard/);
  assert.match(js, /ochre-security-telemetry/);
  assert.match(js, /data\.mfaAvailable/);
  assert.match(js, /data\.mfaEnabled/);
  assert.match(js, /data\.emailApplicable/);
  assert.match(js, /data\.emailVerified/);
  assert.match(js, /data\.assuranceLevel/);
  assert.match(js, /security-next-step-action/);
  assert.doesNotMatch(js, /activeDeviceCount|failedLoginCount|blockedAttemptCount|suspiciousLocation|loginHistory|deviceDistribution/i);
  assert.match(html, /id="security-next-step-action"/);
  assert.match(html, /id="security-posture-status"/);
  assert.match(html, /id="security-last-login"/);
  assert.match(html, /id="security-current-device-detail"/);
});

test("Security actions remain connected to existing handlers and unsupported actions stay unavailable", async () => {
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
});

test("Security layout stays unboxed, responsive, accessible and aligned to the Ochre palette", async () => {
  const css = await read("site/assets/ochre-id-aaa.css");
  assert.match(css, /security-control-row/);
  assert.match(css, /security-action-pill/);
  assert.match(css, /security-danger-row/);
  assert.match(css, /security-next-step/);
  assert.match(css, /security-protected-pill\\[data-status/);
  assert.match(css, /padding-inline:20px/);
  assert.match(css, /border-radius:999px/);
  assert.match(css, /\.of-account-page \.id-mobile-nav\{[\s\S]*?position:fixed/);
  assert.match(css, /@media\(max-width:620px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});
