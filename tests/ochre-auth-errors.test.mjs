import test from "node:test";
import assert from "node:assert/strict";
import { classifyAuthError, authErrorMessage } from "../site/assets/ochre-auth-errors.mjs";

test("classifies Gmail SMTP authentication failures as email service errors", () => {
  assert.equal(classifyAuthError({ status: 500, code: "unexpected_failure", message: "535 5.7.8 Username and Password not accepted" }), "email_service");
});

test("classifies Supabase email rate limits separately", () => {
  assert.equal(classifyAuthError({ status: 429, code: "over_email_send_rate_limit" }), "rate_limit");
});

test("classifies redirect allowlist failures separately", () => {
  assert.equal(classifyAuthError({ status: 400, message: "redirect URL not allowed" }), "redirect");
});

test("falls back safely for unknown auth errors", () => {
  assert.equal(classifyAuthError({ status: 400, message: "invalid email" }), "generic");
});

test("provides localized SMTP delivery guidance", () => {
  assert.match(authErrorMessage("email_service", "tr"), /E-posta sunucusu/);
  assert.match(authErrorMessage("email_service", "en"), /email server/i);
});
