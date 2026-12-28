# Ochre Foundry — Official Studio & Player Portal

Bilingual Turkish/English corporate website and player ecosystem for Ochre Foundry. Cloudflare Pages output directory: `site/`.

## Public website
- `/` — Ochre Foundry studio homepage.
- `/games/` — public game catalogue.
- `/games/kokvara-oath/` — KOKVARA OATH game page; the current main-branch game homepage is preserved here.
- `/founder/` — founder profile.
- `/contact/` — official studio contact channels.
- `/account/` — Ochre ID and Ochre Passport account surface.
- `/launcher/` — Ochre Launcher and secure update-system status.
- `/platform/` — authenticated player hub/PWA surface.

## Player identity and services
- Optional TOTP two-factor authentication with authenticator-app QR enrollment, sign-in challenge, factor removal, and AAL2 enforcement through restrictive RLS policies on player data.
- Ochre ID account controls: email-change verification, password setup/reset, current-session sign-out, revocation of other refresh sessions, and player-ID copy.
- Ochre Passport: profile, game catalogue, platform-verified entitlements, cloud-save metadata, friends, achievements, activity history and JSON data export.
- Steam and Google Play links are read-only in the browser and appear only when trusted server-side verification creates a linked platform-account row. The public client cannot forge a platform link.
- Supabase project uses separate `ochre_` tables for shared player identity and services.
- `ochre_profiles`: player profile and generated OCH- player ID.
- `ochre_game_catalog`: public game catalogue; KOKVARA OATH remains marked in development.
- `ochre_cloud_saves`: per-user, per-game, per-slot JSONB save storage with RLS ownership policies, a 1 MiB payload limit, revision tracking and restricted column privileges.
- Browser code uses only the Supabase publishable key; no service-role key is included.
- Magic-link UI is wired to Supabase Auth, but production email/redirect behavior still requires the `https://ochre-foundry.pages.dev/account/` redirect URL to be allowed in Auth settings and tested.
- Godot shared cloud-save integration remains disabled behind a rollout flag until the RPC migration and client path are verified. Existing legacy cloud sync remains active.
- Friends, client-reported achievements/statistics and activity are available with explicit unverified labels where applicable. Competitive leaderboards, secure store-account linking, verified purchase processing and account deletion workflows are not production-ready and must not be represented as live features.

## Game releases and updates
- Public release packages continue to use the GitHub Releases feed: https://github.com/soireeio/Kokvara-Oath/releases
- `site/data/releases.json` remains the fallback source when the GitHub API is unavailable.
- The shared platform manifest is served from `/data/update-manifest.json`. Package/version fields remain empty until a real, verified release is published.
- Windows launcher source and validation workflows remain separate work in progress. Ed25519 signing keys, verified game package metadata, .NET build/test and real Windows runtime QA are required before production updates are enabled.
- Never add fabricated download URLs, release dates or package availability.

## Publishing safeguards
- Intended Cloudflare Pages project: `ochre-foundry`; output: `site/`.
- The migration is staged on a branch based on the current `main`; it is not merged or deployed until the separate Pages project and domain routing are verified.
- The existing KOKVARA OATH production site must remain intact during migration.
- Do not start Actions workflows or deployment without the owner's explicit instruction.

## Cloudflare preview deployment
A manual GitHub Actions workflow is available at `.github/workflows/deploy-cloudflare-pages-preview.yml`. It only accepts the `corporate-portal-migration` ref and always deploys to the isolated Pages branch `migration-preview`; it cannot publish to the production branch.

Required repository Actions secrets:
- `CLOUDFLARE_API_TOKEN`: Cloudflare API token scoped to the target account with **Cloudflare Pages: Edit** permission.
- `CLOUDFLARE_ACCOUNT_ID`: Cloudflare account ID that owns the existing `ochre-foundry` Pages project.

After both secrets are configured, run **Actions → Deploy Ochre Foundry preview to Cloudflare Pages → Run workflow**, selecting `corporate-portal-migration`. The preview should be available at the Cloudflare Pages branch-preview URL for `migration-preview`. Verify the homepage, `/games/`, `/games/kokvara-oath/`, `/founder/`, `/account/` and `/platform/` before any production cutover. Do not merge to `main` as part of preview validation.
