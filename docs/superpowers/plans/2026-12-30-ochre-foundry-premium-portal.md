# Ochre Foundry Premium Portal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Deliver a coherent, responsive, bilingual Ochre Foundry studio portal with reliable navigation, truthful game/account states and consistent visual design.

**Architecture:** Retain the existing static Cloudflare Pages architecture and the working SPA content renderer. Replace the conflicting global shell with one accessible shared header/settings system, remove redundant navigation and placeholder content, and restore the known-good username/password Ochre ID frontend already backed by the deployed Edge Function.

**Tech Stack:** HTML, CSS, vanilla JavaScript, Node.js 22 built-in test runner, Cloudflare Pages, existing Supabase Edge Function.

**Spec:** docs/superpowers/specs/2026-12-30-ochre-foundry-premium-portal.md

## Global Constraints
- Cloudflare Pages production branch is ochre-foundry-portal; never modify main.
- Static site output remains site/; no framework or paid-service dependency.
- Use only verified brand, founder and game facts.
- Keep Kokvara Oath marked in development; do not invent release dates or download URLs.
- Turkish and English are the only fully supported site languages.
- Preserve existing Supabase tables and deployed Edge Function contract.
- No game-repository changes.

## Review Focus
- 360–430px mobile width: header fit, menu scrolling and safe-area insets.
- 768–1100px tablet/desktop mode: header collapses before navigation collides.
- Keyboard-only navigation: menu/settings Escape, focus return and visible focus.
- Empty/missing game and announcement data: no blank panels or false actions.
- Auth mismatch: account frontend action names, recovery flow and password-change server route match the deployed function.

---

### Task 1: Add portal regression contracts

**Files:**
- Create: tests/portal-experience.test.mjs

**Interfaces:**
- Tests inspect static source files under site/; no browser or external network required.

- [ ] Assert the shared shell is the sole visible primary navigation and all destinations resolve.
- [ ] Assert the mobile/tablet breakpoint prevents a crowded desktop header.
- [ ] Assert settings language controls remain in the settings drawer.
- [ ] Assert no empty team/project placeholders or fake disabled game actions remain.
- [ ] Assert the game route is not redirected away and is included in the sitemap.
- [ ] Assert the account route uses the username/password auth contract.

### Task 2: Rebuild the shared navigation and settings shell

**Files:**
- Modify: site/assets/shared-layout.js
- Modify: site/assets/shared-layout.css

**Interfaces:**
- Header mount: #of-site-header.
- Settings trigger/panel: #of-settings-trigger, #of-settings-panel.
- Shared language event: ochre-language-change.

- [ ] Use one responsive header with studio identity, five meaningful destinations, player-account CTA and settings trigger.
- [ ] Keep the global nav text-only on wide desktop; render rich icon/description destination rows in the menu sheet.
- [ ] Collapse navigation at 1100px and below; preserve 44px controls and safe-area-aware menu scrolling.
- [ ] Implement menu/settings ARIA state, Escape dismissal, focus restoration, background scroll lock and focus containment.
- [ ] Keep language switching persistent and synchronized with page-local content.

### Task 3: Refine the studio portal and game content

**Files:**
- Modify: site/index.html
- Modify: site/assets/ochre-app.css
- Modify: site/assets/ochre-app.js
- Modify: site/data/games.json only if a real data inconsistency is found.

**Interfaces:**
- Preserve existing data-section values and SPA route parsing.
- Preserve game-sheet open/close and history behavior.

- [ ] Remove the duplicate visible sidebar; keep its hidden controls only if required by existing app code.
- [ ] Establish one editorial content hierarchy with a strong studio hero, Kokvara showcase, real development notes, founder and social contact.
- [ ] Use local wolf and Ulukayın tree marks at deliberate sizes.
- [ ] Remove empty team skeletons and unannounced-project placeholder cards.
- [ ] Replace the oversized announcement blank area with content-driven sizing and a meaningful empty state.
- [ ] Hide unavailable download/play/store actions instead of presenting dead links.

### Task 4: Restore and polish the Ochre ID account frontend

**Files:**
- Modify: site/account/index.html
- Modify: site/assets/ochre-id.js
- Modify: site/assets/ochre-id-auth.css and/or site/assets/ochre-account.css as required.

**Interfaces:**
- Use the known-good username/password, recovery-code and TOTP UI from the merged portal work.
- Edge Function URL: /functions/v1/ochre-id-auth.
- Do not expose service-role credentials or change database tables.

- [ ] Restore username/password registration and sign-in, legacy account migration and one-time recovery-code flow.
- [ ] Keep account profile, MFA, linked accounts, purchases and pending cloud/game integrations truthfully labelled.
- [ ] Ensure password changes call the server-side screened action; reconcile the existing rate-limit migration before exposing this action.

### Task 5: Fix routes, metadata and production safeguards

**Files:**
- Modify: site/_redirects
- Modify: site/sitemap.xml
- Modify: site/index.html
- Modify: SITE_MEMORY.md
- Create/update: this plan and spec.

- [ ] Serve the real Kokvara Oath page at /games/kokvara-oath/; retain only valid legacy redirects.
- [ ] Keep canonical URLs and sitemap entries aligned with actual routes.
- [ ] Update SITE_MEMORY with branch, commits, verification and any pending production-only controls.

### Task 6: Validate and deliver

- [ ] Run node --test tests/*.test.mjs through the repository PR workflow.
- [ ] Verify Cloudflare Pages preview deployment.
- [ ] Inspect homepage, worlds, development log, games, founder, contact, account and settings in a real browser.
- [ ] Verify responsive source breakpoints and mobile menu behavior; do not claim untested device coverage.
- [ ] Do not merge or deploy production until the preview and required checks pass and production rollout is explicitly authorized.
