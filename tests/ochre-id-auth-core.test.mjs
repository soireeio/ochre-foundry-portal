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
test("requires eight characters and respects the 72-byte password ceiling", () => {
  assert.equal(validatePassword("pass1234"), true);
  assert.equal(validatePassword("short"), false);
  assert.equal(validatePassword("ş".repeat(36)), true);
  assert.equal(validatePassword("ş".repeat(37)), false);
  assert.equal(validatePassword("a".repeat(73)), false);
  assert.equal(validatePassword("😀abc1234"), true);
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
test("Edge Function applies the same eight-character and 72-byte password policy", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /Array\.from\(value\)\.length/);
  assert.match(source, /characters >= 8 && size <= 72/);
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
    return new Response(expectedSuffix + ":42\r\n" + "0".repeat(35) + ":0\r\n");
  });
  assert.equal(found, true);
  assert.equal(requestedUrl, "https://api.pwnedpasswords.com/range/5BAA6");
  assert.equal(requestedOptions.headers["Add-Padding"], "true");
  assert.equal(requestedOptions.headers["User-Agent"], "Ochre-ID/1.0");
  assert.equal(requestedUrl.includes(expectedSuffix), false);
});

test("does not flag a password when its hash suffix is absent or only padded with zero count", async () => {
  const found = await isPwnedPassword("password", async () =>
    new Response("0".repeat(35) + ":0\r\n" + "F".repeat(35) + ":2\r\n")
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


test("Edge Function screens every new or replacement password", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.equal((source.match(/isPwnedPassword\(body\.password\)/g) || []).length, 2);
  assert.equal((source.match(/isPwnedPassword\(body\.new_password\)/g) || []).length, 2);
  assert.match(source, /action === "change_password"/);
  assert.match(source, /password_check_unavailable/);
});

test("recovery checks the proposed password before consuming its one-time code", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  const recoveryStart = source.indexOf('if (action === "recover")');
  const recoveryEnd = source.indexOf('if (action === "change_password")', recoveryStart);
  const recoveryBlock = source.slice(recoveryStart, recoveryEnd);
  assert.ok(recoveryBlock.indexOf("isPwnedPassword(body.new_password)") < recoveryBlock.indexOf('admin.rpc("consume_ochre_recovery_code"'));
});

test("account password changes use the server-side screened action", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(source, /invokeAuth\("change_password", \{ new_password: password \}, true\)/);
  assert.match(source, /apikey: SUPABASE_PUBLISHABLE_KEY/);
  assert.doesNotMatch(source, /client\.auth\.updateUser\(\{ password \}\)/);
});


test("new and replacement passwords require at least 12 characters while login keeps legacy compatibility", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /function validNewPassword\(value\)/);
  assert.match(source, /Array\.from\(value\)\.length >= 12/);
  assert.match(source, /if \(!validPassword\(body\.password\)\) return json\(\{ error: "invalid_credentials" \}/);
  assert.equal((source.match(/validNewPassword\(body\.password\)/g) || []).length, 2);
  assert.equal((source.match(/validNewPassword\(body\.new_password\)/g) || []).length, 2);
});

test("change-password rate limiting is permitted by the database table and RPC", async () => {
  const { readFile } = await import("node:fs/promises");
  const migration = await readFile(new URL("../supabase/migrations/20261230120000_ochre_auth_change_password_rate_limit.sql", import.meta.url), "utf8");
  assert.match(migration, /ochre_auth_rate_limits_action/);
  assert.match(migration, /'change_password'/);
  assert.match(migration, /consume_ochre_auth_rate_limit/);
});

test("Cloudflare Pages ships baseline browser security headers and CSP report-only", async () => {
  const { readFile } = await import("node:fs/promises");
  const headers = await readFile(new URL("../site/_headers", import.meta.url), "utf8");
  for (const header of ["Content-Security-Policy-Report-Only:", "X-Frame-Options: DENY", "Referrer-Policy:", "Permissions-Policy:", "X-Content-Type-Options: nosniff"]) {
    assert.ok(headers.includes(header), "Missing " + header);
  }
});

test("gitignore excludes local environment and private key files", async () => {
  const { readFile } = await import("node:fs/promises");
  const ignore = await readFile(new URL("../.gitignore", import.meta.url), "utf8");
  for (const pattern of [".env", ".env.*", "!.env.example", "*.pem", "*.key", "*.p12", "*.pfx"]) {
    assert.ok(ignore.split(/\r?\n/).includes(pattern), "Missing ignore rule " + pattern);
  }
});
