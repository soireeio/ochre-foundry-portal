# Ochre ID — Secure Registration Restoration

## Intent
Restore working Ochre ID account creation without reopening Supabase's public signup endpoint or weakening the password-safety controls that motivated closing it.

## Current findings
- Supabase Auth is intentionally configured with `Allow new users to sign up` disabled.
- Production `site/assets/ochre-id.js` still calls `client.auth.signUp()` for registration and `signInWithOtp()` for the email flow. Those direct calls are rejected while signup is disabled.
- The deployed `ochre-id-auth` Edge Function already implements the intended username/password path: server-side `admin.createUser`, HIBP Pwned Passwords screening, rate limiting, one-time recovery codes and legacy-account claim.
- The function was active at version 1 during initial discovery; after explicit approval it is deployed as ACTIVE v3. The database migration for `change_password` rate limiting is applied.
- Two existing Auth users have passwords and confirmed email addresses, but neither has an Ochre username handle. They must remain intact and retain an email/password legacy sign-in and account-claim path.
- The email password-reset form currently calls `client.auth.updateUser({ password })` directly, bypassing HIBP screening. This route must be removed from the production account UI.

## Goals
1. New accounts are created only through `ochre-id-auth` action `register`; public Supabase signups remain disabled.
2. New/replacement passwords are screened through HIBP k-anonymity on the server and rejected if compromised or if the check is unavailable.
3. New/replacement passwords use one consistent policy: at least 12 Unicode characters, no more than 72 UTF-8 bytes, and lowercase, uppercase, numeric and symbol characters. Existing-password login retains legacy compatibility.
4. Existing email/password accounts can sign in through a legacy path and claim an Ochre username without changing their Auth user IDs or losing account data.
5. Recovery uses one-time recovery codes; no password-reset route may call Supabase `updateUser({ password })` directly.
6. Keep rate limiting, trusted Cloudflare client-IP validation, RLS and service-role-only access to auth support tables.
7. Keep existing TOTP/MFA account controls and the current account-page visual layout.

## Non-goals
- Do not enable Supabase public signups.
- Do not introduce email, SMS, SMTP, paid APIs or third-party auth providers for new accounts.
- Do not delete, recreate, merge or bulk-modify existing Auth users.
- Do not change the Supabase project, database ownership model or unrelated portal pages.
- Do not claim native Supabase leaked-password protection is enabled; the HIBP Edge Function is an application-level mitigation.

## Approaches
1. **Restore the username/password Edge Function flow (selected).** Keep public signup disabled; route new registration, password recovery, account claim and password changes through the existing Edge Function. Preserve a legacy email/password sign-in path for the two existing accounts. This matches the original PR #13 security design and uses already deployed infrastructure.
2. Re-enable public email signup and retain magic links. Rejected because it reverses the deliberate signup gate and leaves the UI on the direct Auth path rather than the screened Edge Function.
3. Replace Supabase Auth entirely. Rejected because it risks existing user IDs/sessions and duplicates infrastructure already in place.

## Security invariants
- `verify_jwt = false` remains intentional only because the Edge Function validates bearer sessions itself for authenticated actions.
- Public actions are limited to register, username login, legacy email/password login and recovery-code recovery; privileged account actions require a verified user session and AAL2 whenever that user has a verified MFA factor.
- The full password and full SHA-1 hash are never sent to HIBP; only the first five SHA-1 characters are sent. HIBP errors fail closed.
- Trusted IP comes only from `cf-connecting-ip`; do not trust `x-forwarded-for`. Missing trusted IP fails closed.
- `ochre_auth_handles`, `ochre_recovery_codes` and `ochre_auth_rate_limits` remain RLS-enabled, with no anon/authenticated table privileges and service_role-only access.
- Preserve the two existing Auth user IDs. Legacy sign-in followed by `claim` must not create a replacement Auth user.
- Verify the exact bearer token with Auth before trusting its signed `aal` claim. Check verified MFA factors server-side for `claim`, `change_password` and `generate_recovery_codes`; fail closed if factor status cannot be read.
- Preserve restrictive AAL2 RLS policies on all player-data tables for users with verified MFA factors.

## Acceptance criteria
- New registration succeeds through Edge Function `register` while Supabase public signup remains disabled.
- The UI never calls `auth.signUp`, `signInWithOtp`, `resetPasswordForEmail` or `updateUser({ password })` for the new account flow.
- New/replacement password actions reject weak, compromised and HIBP-unavailable cases server-side.
- Existing legacy email/password login succeeds without creating a user; claim adds a username handle to the same Auth user ID.
- Recovery-code password reset screens the new password before atomically consuming the code.
- New accounts receive 10 one-time recovery codes; only hashes are stored.
- MFA/TOTP controls and the signed-in Passport remain functional.
- Automated tests pass; source parsing and CSS balance checks pass.
- Edge Function v3 is deployed only after explicit approval; public Supabase signup remains disabled.
- Production website was merged with commit `864436a64cdc0a0d85b52cecb3bfcfa7e01ece6e` after explicit approval. Live Cloudflare deployment and real account E2E checks remain pending verification.
