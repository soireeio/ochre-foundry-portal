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
