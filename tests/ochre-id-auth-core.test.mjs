import test from "node:test";
import assert from "node:assert/strict";
import { normalizeUsername, validatePassword, validateNewPassword, normalizeRecoveryCode, isRecoveryCode, formatRecoveryCode } from "../site/assets/ochre-id-auth-core.mjs";

test("normalizes valid usernames to lowercase", () => {
  assert.equal(normalizeUsername("  Soiree_7  "), "soiree_7");
});
test("rejects unsupported, reserved username values and lengths", () => {
  assert.equal(normalizeUsername("ab"), null);
  assert.equal(normalizeUsername("bad name"), null);
  assert.equal(normalizeUsername("name@example.com"), null);
  assert.equal(normalizeUsername("a".repeat(21)), null);
  for (const reserved of ["admin", "administrator", "support", "ochre", "ochrefoundry", "system", "root", "moderator"]) assert.equal(normalizeUsername(reserved), null);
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
  const formStart = source.indexOf('$("#game-password-form").addEventListener');
  const formEnd = source.indexOf('$("#friend-search-form")', formStart);
  const passwordForm = source.slice(formStart, formEnd);
  assert.match(passwordForm, /invokeAuth\("change_password", \{ new_password: password \}, true\)/);
  assert.doesNotMatch(passwordForm, /client\.auth\.updateUser\(\{ password \}\)/);
});


test("new and replacement passwords enforce the full server-side policy while legacy login remains compatible", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /function validNewPassword\(value\)/);
  assert.match(source, /const characters = Array\.from\(value\)\.length/);
  assert.match(source, /return characters >= 12/);
  assert.match(source, /\\p\{Ll\}/);
  assert.match(source, /\\p\{Lu\}/);
  assert.match(source, /\\p\{N\}/);
  for (const [action, passwordField, nextAction] of [
    ["register", "body.password", "login"],
    ["claim", "body.password", "recover"],
    ["recover", "body.new_password", "change_password"],
    ["change_password", "body.new_password", "generate_recovery_codes"]
  ]) {
    const start = source.indexOf('if (action === "' + action + '")');
    const end = nextAction === "unknown_action"
      ? source.indexOf('return json({ error: "unknown_action" }', start + 1)
      : source.indexOf('if (action === "' + nextAction + '")', start + 1);
    assert.ok(start >= 0 && end > start, "Missing action block: " + action);
    assert.match(source.slice(start, end), /validNewPassword\(/, action + " must use the new-password policy");
    assert.ok(source.slice(start, end).includes(passwordField), action + " must validate its password field");
  }
  const loginStart = source.indexOf('if (action === "login")');
  const loginEnd = source.indexOf('if (action === "claim")', loginStart + 1);
  assert.match(source.slice(loginStart, loginEnd), /validPassword\(body\.password\)/);
});

test("public registration and username login use the screened Edge Function, not direct Auth signup or OTP", async () => {
  const { readFile } = await import("node:fs/promises");
  const html = await readFile(new URL("../site/account/index.html", import.meta.url), "utf8");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(html, /id="auth-username"/);
  assert.match(html, /id="auth-password"/);
  assert.match(source, /invokeAuth\("register"/);
  assert.match(source, /invokeAuth\("login"/);
  assert.doesNotMatch(source, /client\.auth\.signUp\(/);
  assert.doesNotMatch(source, /client\.auth\.signInWithOtp\(/);
});

test("legacy email accounts can sign in and claim a username without creating a replacement user", async () => {
  const { readFile } = await import("node:fs/promises");
  const html = await readFile(new URL("../site/account/index.html", import.meta.url), "utf8");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  const edge = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(html, /id="legacy-form"/);
  assert.match(html, /id="claim-account-form"/);
  assert.match(source, /client\.auth\.signInWithPassword\(/);
  assert.match(source, /invokeAuth\("claim"/);
  const claimStart = edge.indexOf('if (action === "claim")');
  const recoverStart = edge.indexOf('if (action === "recover")', claimStart);
  const claim = edge.slice(claimStart, recoverStart);
  assert.match(claim, /currentUserFromRequest\(req\)/);
  assert.match(claim, /updateUserById\(user\.id/);
  assert.doesNotMatch(claim, /admin\.auth\.admin\.createUser/);
});

test("password recovery uses one-time recovery codes and never writes a password directly from the browser", async () => {
  const { readFile } = await import("node:fs/promises");
  const html = await readFile(new URL("../site/account/index.html", import.meta.url), "utf8");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(html, /id="recovery-username"/);
  assert.match(html, /id="recovery-code"/);
  assert.match(html, /id="recovery-codes-list"/);
  assert.match(source, /invokeAuth\("recover"/);
  assert.match(source, /invokeAuth\("generate_recovery_codes"/);
  assert.doesNotMatch(source, /client\.auth\.resetPasswordForEmail\(/);
  assert.doesNotMatch(source, /client\.auth\.updateUser\(\{\s*password/);
});

test("authenticated password changes do not require a username in the request or handle lookup", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /action !== "change_password"/);
  const start = source.indexOf('if (action === "change_password")');
  const end = source.indexOf('if (action === "generate_recovery_codes")', start + 1);
  const block = source.slice(start, end);
  assert.match(block, /currentUserFromRequest\(req\)/);
  assert.match(block, /isPwnedPassword\(body\.new_password\)/);
  assert.match(block, /updateUserById\(user\.id/);
  assert.doesNotMatch(block, /ochre_auth_handles/);
});


test("new passwords require 12 characters, all character groups and stay within 72 UTF-8 bytes", async () => {
  const { validateNewPassword } = await import("../site/assets/ochre-id-auth-core.mjs");
  assert.equal(validateNewPassword("StrongPass12!"), true);
  assert.equal(validateNewPassword("longpassword12"), false);
  assert.equal(validateNewPassword("Longpassword12"), false);
  assert.equal(validateNewPassword("StrongPass12"), false);
  assert.equal(validateNewPassword("StrongPass!"), false);
  assert.equal(validateNewPassword("Abcdefghijk1!"), true);
  assert.equal(validateNewPassword("A".repeat(12) + "1!"), false);
  assert.equal(validateNewPassword("Abcdefghijk1!" + "ş".repeat(30)), false);
});


test("synthetic account emails stay private and legacy account migration preserves MFA", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(source, /user\.app_metadata\?\.auth_mode === "ochre_username_password"/);
  assert.match(source, /\$\("#account-email"\)\.hidden = syntheticEmail \|\| !user\.email/);
  assert.match(source, /\$\("#email-change-form"\)\.hidden = syntheticEmail/);
  assert.match(source, /\$\("#claim-account-form"\)\.hidden = usernameAuth/);
  assert.match(source, /client\.auth\.mfa\.challenge/);
  assert.doesNotMatch(source, /client\.auth\.updateUser\(\{\s*password/);
});


test("MFA challenge hides account mode switching until verification completes", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  const start = source.indexOf("async function beginLoginMfa");
  const end = source.indexOf("function renderGames", start);
  const challenge = source.slice(start, end);
  assert.match(challenge, /\$\("#auth-mode-switch"\)\.hidden = true/);
});


test("privileged account actions enforce verified MFA assurance server-side", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");
  assert.match(source, /admin\.auth\.admin\.mfa\.listFactors\(\{ userId:/);
  assert.match(source, /claims\.aal === "aal2"/);
  assert.match(source, /userClient\.auth\.getUser\(token\)/);
  for (const [action, nextAction] of [
    ["claim", "recover"],
    ["change_password", "generate_recovery_codes"],
    ["generate_recovery_codes", "unknown_action"]
  ]) {
    const start = source.indexOf('if (action === "' + action + '")');
    const end = nextAction === "unknown_action"
      ? source.indexOf('return json({ error: "unknown_action" }', start + 1)
      : source.indexOf('if (action === "' + nextAction + '")', start + 1);
    assert.ok(start >= 0 && end > start, "Missing action block: " + action);
    const block = source.slice(start, end);
    assert.match(block, /requireMfaAssurance\(auth\)/);
    assert.ok(block.indexOf("requireMfaAssurance(auth)") < block.indexOf("consumeRateLimit"), action + " checks MFA before rate limiting");
  }
  assert.match(source, /mfa_status_unavailable/);
  assert.match(source, /mfa_required/);
});
\n\ntest("registration returns field-specific errors instead of a generic invalid-input response", async () => {\n  const { readFile } = await import("node:fs/promises");\n  const source = await readFile(new URL("../supabase/functions/ochre-id-auth/index.ts", import.meta.url), "utf8");\n  assert.match(source, /error: \\"invalid_username\\"/);\n  assert.match(source, /error: \\"invalid_display_name\\"/);\n});\n