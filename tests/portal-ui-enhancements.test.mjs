import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getPasswordStrength } from "../site/assets/ochre-id-auth-core.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("password strength requires length and all four character groups for strong", () => {
  assert.deepEqual(getPasswordStrength(""), { score: 0, label: "weak" });
  assert.equal(getPasswordStrength("short").label, "weak");
  assert.equal(getPasswordStrength("longpassword12").label, "fair");
  assert.equal(getPasswordStrength("Longpassword12").score, 3);
  assert.deepEqual(getPasswordStrength("Longpassword12!"), { score: 4, label: "strong" });
});

test("shared theme keeps both sun and moon states with the Ulukayin ornament", async () => {
  const source = await read("../site/assets/shared-layout.js");
  assert.match(source, /of-theme-icon-moon/);
  assert.match(source, /of-theme-icon-sun/);
  assert.match(source, /of-theme-ornament/);
  assert.match(source, /of-scroll-progress/);
});

test("newsroom search is expandable and retains its filter input", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  assert.match(html, /id="announcement-search-toggle"/);
  assert.match(html, /id="announcement-search-panel"/);
  assert.match(html, /id="announcement-search"/);
  assert.match(script, /announcement-search-toggle/);
  assert.match(script, /event\.key\s*===\s*"Escape"/);
});

test("account password fields have independent visibility and strength guidance", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  assert.equal((html.match(/data-password-toggle/g) || []).length, 2);
  assert.match(html, /id="password-strength"/);
  assert.equal((html.match(/data-password-rule=/g) || []).length, 5);
  assert.match(script, /getPasswordStrength/);
  assert.match(script, /data-password-toggle/);
});

test("account progress uses numbered completion states and skeletons clear on readiness", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(html, /id="of-account-skeleton"/);
  assert.match(script, /setAuthStep\(3\)/);
  assert.match(script, /finishAccountLoading/);
  assert.match(css, /\.auth-steps::before/);
  assert.match(script, /marker\.textContent = complete \? "✓"/);
});

test("portal skeleton clears after data initialization and scroll progress is motion-safe", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  const sharedCss = await read("../site/assets/shared-layout.css");
  const appCss = await read("../site/assets/ochre-app.css");
  assert.match(html, /id="of-app-skeleton"/);
  assert.match(script, /of-app-skeleton/);
  assert.match(script, /finally/);
  assert.match(sharedCss, /of-scroll-progress/);
  assert.match(sharedCss, /of-global-skeleton/);
  assert.match(sharedCss, /prefers-reduced-motion/);
  assert.match(await read("../site/assets/shared-layout.js"), /of-global-skeleton/);
  assert.match(appCss, /ofSkeletonShimmer/);
});
