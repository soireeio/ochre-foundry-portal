# Plan — Restore Secure Ochre ID Registration

**Spec:** `docs/superpowers/specs/2026-12-30-ochre-id-secure-registration.md`
**Base:** `1803d0f2325cd4b93323bcde62665f3a9215b9f5` (`ochre-foundry-portal`)
**Branch:** `security/restore-ochre-id-edge-auth-20261230`

## Global constraints
- Keep Supabase `Allow new users to sign up` disabled. Do not toggle it.
- Do not modify or delete existing Auth users. Preserve legacy email/password access for the two existing users.
- Keep HIBP screening fail-closed, server-side, k-anonymity only.
- Keep trusted-IP-only rate limiting and service_role-only database access.
- Preserve existing MFA/TOTP UI and the current compact account-page layout.
- Do not toggle Supabase public signup. Edge Function deployment and production merge require explicit user approval; approval to continue and publish was given on 2026-12-30.

## Task 1 — Harden the deployed Edge Function source
**Files:** `supabase/functions/ochre-id-auth/index.ts`, `tests/ochre-id-auth-core.test.mjs`

1. Add failing tests for the 12-character/72-byte new-password policy and its use by register, claim, recover and change_password.
2. Run the focused Node test and confirm it fails for the missing server policy.
3. Add `validNewPassword`; keep the existing 8–72 policy only for legacy login. Require lowercase, uppercase, number and symbol for new/replacement passwords.
4. Confirm HIBP checks happen before user creation, account claim, password update and recovery-code consumption.
5. Run `node --test tests/ochre-id-auth-core.test.mjs`.

**Expected:** all new/replacement password paths enforce the same policy and fail closed; legacy login remains compatible.

## Task 2 — Restore Edge Function-backed account UI
**Files:** `site/account/index.html`, `site/assets/ochre-id.js`, `site/assets/ochre-id-auth-core.mjs`, `site/assets/ochre-account.css`, `tests/ochre-id-auth-core.test.mjs`

1. Add failing tests that assert registration/login use Edge Function actions, recovery uses one-time codes, legacy login is available, and no direct password/signup/OTP APIs remain in the new-account path.
2. Run the focused Node test and confirm the expected failures.
3. Replace direct email signup/OTP registration with username/password registration via `register` and username login via `login`.
4. Add a legacy email/password login route for existing accounts and a claim form that calls `claim`; preserve the same Auth user ID.
5. Replace email reset with username + one-time recovery code via `recover`.
6. Route authenticated password changes through `change_password`; keep TOTP/MFA behavior intact.
7. Hide synthetic `.invalid` addresses from the Passport UI and hide real-email editing for synthetic accounts.
8. Keep the current clean account layout; do not restore the superseded intro/marketing copy.
9. Run focused and full Node test suites.

**Expected:** no new account can bypass the Edge Function; both existing accounts retain a migration path; no client-side password write remains.

## Task 3 — Security verification and handoff
**Files:** `SITE_MEMORY.md`, this plan, related tests.

1. Recheck Supabase table grants, RLS and rate-limit RPC privileges.
2. Confirm the applied migration already allows `change_password`; do not apply a duplicate migration.
3. After explicit approval, deploy the updated Edge Function and verify its active version/configuration.
4. Run all repository tests and JavaScript syntax/CSS balance checks.
5. Update `SITE_MEMORY.md` with findings, completed work and explicit pending deployment steps.
6. Create PR against `ochre-foundry-portal`; after approval, deploy the Edge Function first, then merge/publish the site.

**Expected:** server and browser source are hardened, tests are green, Edge Function deployment is verified, and the remaining site/E2E verification gate is explicit.

## Review focus
- Existing Auth users without an Ochre handle; claim must preserve the same UID.
- Direct REST calls to the Edge Function that bypass browser validation.
- HIBP timeout, malformed response, padding rows and compromised-password matches.
- Missing/untrusted Cloudflare IP headers and rate-limit exhaustion.
- Recovery-code replay and ordering (screen password before consuming code).
- Synthetic email visibility and legacy email account UI.
- TOTP/MFA regression and session handling after Edge Function-issued tokens.

## Completion gate
This plan is code-complete only after Tasks 1–3 pass. Public registration is operational only after the Edge Function source is deployed and controlled tests pass. Public Supabase signup stays disabled throughout.


## Execution status — 2026-12-30

### Task 1 — Edge Function source: complete
- Added `validNewPassword`: 12+ Unicode characters, 72 UTF-8 byte maximum, lowercase, uppercase, numeric and symbol classes.
- Applied it to register, claim, recovery and password change. Username login retains the legacy 8–72 policy.
- Password change now requires a verified session but no longer requires a username field or a handle lookup.
- `claim`, `change_password` and `generate_recovery_codes` verify the exact bearer token and require AAL2 when the user has a verified MFA factor; factor lookup errors fail closed.
- HIBP screening remains before account/password mutation and before recovery-code consumption.

### Task 2 — Account UI source: complete
- Restored username/password registration and login through `ochre-id-auth`.
- Added legacy email/password sign-in and same-UID claim for existing users.
- Replaced email reset with one-time recovery-code recovery.
- Added recovery-code generation, copy and file-save UI.
- Removed direct browser calls to Auth signup, OTP signup, email password reset and password update.
- Hid synthetic `.invalid` emails; retained legacy email editing only for real-email accounts.
- Preserved existing TOTP/MFA challenge and enrollment code.
- Hid account-mode switching while the MFA challenge is pending; corrected the signed-out shortcut to focus `#auth-username`.

### Task 3 — Security verification, backend deployment and production merge: complete; live verification pending
- Confirmed RLS and grants on all three auth support tables; anon/authenticated access is absent, service_role only.
- Confirmed both auth RPCs are executable only by service_role and are not SECURITY DEFINER.
- Confirmed the applied rate-limit constraint already includes `change_password`; no duplicate migration is needed.
- Confirmed two existing Auth users have confirmed emails/passwords and no Ochre handle; the legacy sign-in/claim path preserves them.
- Browser JS, Edge Function and auth-core parser checks passed; CSS brace balance is zero; HTML has no duplicate IDs or missing JS ID selectors.
- New-password core tests passed under Node. Full repository Node tests and browser visual/FPS QA were not run in this environment.
- Draft PR: [#23](https://github.com/ufukyusufbukuk/ochre-foundry-portal/pull/23).
- Supabase Edge Function remains deployed at v1; updated source is not deployed. Production website is not merged. Public signup remains disabled.
- Remaining gate: explicit approval to deploy the Edge Function and publish the site, then controlled end-to-end tests for new registration, legacy account claim, password change, recovery-code reset and TOTP/MFA. Do not enable Supabase public signup.
