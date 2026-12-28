import test from "node:test";
import assert from "node:assert/strict";
import { normalizeUsername, validatePassword, normalizeRecoveryCode, isRecoveryCode, formatRecoveryCode } from "../site/assets/ochre-id-auth-core.mjs";

test("normalizes valid usernames to lowercase", () => {
  assert.equal(normalizeUsername("  Soiree_7  "), "soiree_7");
});
test("rejects unsupported username characters and lengths", () => {
  assert.equal(normalizeUsername("ab"), null);
  assert.equal(normalizeUsername("bad name"), null);
  assert.equal(normalizeUsername("name@example.com"), null);
  assert.equal(normalizeUsername("a".repeat(21)), null);
});
test("enforces the password UTF-8 byte policy", () => {
  assert.equal(validatePassword("correct-horse-battery"), true);
  assert.equal(validatePassword("short"), false);
  assert.equal(validatePassword("ş".repeat(40)), false);
  assert.equal(validatePassword("a".repeat(73)), false);
});
test("normalizes and validates one-time recovery codes", () => {
  assert.equal(normalizeRecoveryCode(" abcd-efgh-jklm-npqr-stuv "), "ABCDEFGHJKLMNPQRSTUV");
  assert.equal(isRecoveryCode("ABCD-EFGH-JKLM-NPQR-STUV"), true);
  assert.equal(isRecoveryCode("ABCD-EFGH-JKLM-NPQR-0000"), false);
  assert.equal(formatRecoveryCode("ABCDEFGHJKLMNPQRSTUV"), "ABCD-EFGH-JKLM-NPQR-STUV");
});

test("Edge Function rate limiting trusts only the Cloudflare client IP header", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /req\.headers\.get\("cf-connecting-ip"\)/);
  assert.match(source, /trusted_client_ip_unavailable/);
  assert.doesNotMatch(source, /req\.headers\.get\("x-forwarded-for"\)/);
});
test("Edge Function rejects non-object JSON request bodies", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /!body \|\| typeof body !== "object" \|\| Array\.isArray\(body\)/);
});


import { isPwnedPassword } from "../supabase/functions/ochre-id-auth/password-check.mjs";

test("checks only the first five SHA-1 characters with the free k-anonymity API", async () => {
  const expectedSuffix = "1E4C9B93F3F0682250B6CF8331B7EE68FD8";
  let requestedUrl = "";
  let requestedOptions;
  const found = await isPwnedPassword("password", async (url, options) => {
    requestedUrl = url;
    requestedOptions = options;
    return new Response(expectedSuffix + ":42\\r\\n" + "0".repeat(35) + ":0\\r\\n");
  });
  assert.equal(found, true);
  assert.equal(requestedUrl, "https://api.pwnedpasswords.com/range/5BAA6");
  assert.equal(requestedOptions.headers["Add-Padding"], "true");
  assert.equal(requestedOptions.headers["User-Agent"], "Ochre-ID/1.0");
  assert.equal(requestedUrl.includes(expectedSuffix), false);
});

test("does not flag a password when its hash suffix is absent or only padded with zero count", async () => {
  const found = await isPwnedPassword("password", async () =>
    new Response("0".repeat(35) + ":0\\r\\n" + "F".repeat(35) + ":2\\r\\n")
  );
  assert.equal(found, false);
});

test("fails closed when the compromised-password service is unavailable or malformed", async () => {
  await assert.rejects(
    () => isPwnedPassword("password", async () => new Response("unavailable", { status: 503 })),
    /password_check_unavailable/
  );
  await assert.rejects(
    () => isPwnedPassword("password", async () => new Response("not-a-valid-range-response")),
    /password_check_unavailable/
  );
  await assert.rejects(
    () => isPwnedPassword("password", async () => { throw new Error("network down"); }),
    /password_check_unavailable/
  );
});
