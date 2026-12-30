# Ochre Foundry Premium Portal — Completion Plan

**Status:** Implementation committed. CI passed 33/33 tests, Cloudflare preview is green and all 13 routes passed content verification. Pixel-level and interactive browser QA remain unverified.

**Goal:** Deliver a coherent, responsive, bilingual Ochre Foundry studio portal with reliable navigation, truthful game/account states and one consistent visual identity.

**Architecture:** Static multi-page Cloudflare Pages site. Every public route uses one shared accessible header/settings shell. No framework, paid API or new deployment platform is introduced.

**Design direction:** Premium editorial-cinematic studio identity: charcoal/near-black surfaces, restrained copper/amber accents, parchment typography, the wolf crest as the studio mark, and the Ulukayın tree as the Kokvara Oath world emblem. Wide desktop navigation is text-led; tablet/mobile navigation becomes a full-screen, icon-led destination menu. Settings own language selection and accessibility preferences.

**Tech stack:** HTML, CSS, vanilla JavaScript, Node.js built-in test runner, Cloudflare Pages and the existing Supabase Edge Function.

**Spec:** docs/superpowers/specs/2026-12-30-ochre-foundry-premium-portal.md

## Constraints
- Cloudflare Pages production branch remains ochre-foundry-portal; never modify main.
- Keep all changes on site/complete-premium-portal-2026-12-30.
- No production merge or deployment without explicit authorization.
- Kokvara Oath remains marked **In Development**. Do not invent release dates, downloads, team members or operational features.
- Turkish and English are the only fully translated languages.
- Account frontend must match the deployed username/password Edge Function; no email magic-link path or TOTP/MFA controls in the current account experience.
- No game-repository changes.

## Completed implementation
- [x] Shared header with studio, worlds, development log, founder and contact destinations.
- [x] Distinct wolf brand mark and player-account icon.
- [x] Responsive menu collapse at 1100px, rich mobile destination rows, focus handling and safe-area padding.
- [x] Settings drawer with TR/EN, reduced motion, larger text and high-contrast preferences.
- [x] Editorial homepage with local game/character artwork, enlarged Ulukayın tree emblem and truthful development note.
- [x] Replaced missing concept-image references with existing local SVG assets.
- [x] Restored username/password Ochre ID UI with two primary tabs and secondary recovery/legacy-account actions.
- [x] Aligned password-change validation with the deployed 8–72 UTF-8 byte policy.
- [x] Removed obsolete language-toggle scripts from games, founder and launcher pages.
- [x] Added shared reveal observer to pages whose content uses reveal states.
- [x] Restored real game routes and removed catch-all redirects to the homepage.
- [x] Updated sitemap, custom 404 page, security headers and environment/key ignore rules.
- [x] Applied and versioned the change_password rate-limit migration.

## Validation still required
- [x] Run node --test tests/*.test.mjs in GitHub Actions; 33/33 tests passed (run 52657166377).
- [x] Confirm Cloudflare Pages preview deployment succeeds (commit preview 8ab2252f).
- [x] Verify all 13 public/account routes through live preview content retrieval; no route fell back to the homepage. Pixel-level visual inspection remains pending.
- [ ] Capture and inspect screenshots at 360–430px, 768–1100px and wide desktop; local browser network access was blocked.
- [ ] Verify menu/settings interactions, keyboard-only navigation, Escape dismissal, focus return and language persistence in a real browser.
- [x] Verify page content, canonical metadata, route targets and image references; removed the unverified launcher-readiness claim. Runtime console errors remain unverified without a browser session.
- [x] Update SITE_MEMORY with validated application commit 80678def, draft PR #17, preview URLs, CI run 52655299045 and remaining unverified items.
- [x] Keep production unchanged; PR #17 remains draft and unmerged.