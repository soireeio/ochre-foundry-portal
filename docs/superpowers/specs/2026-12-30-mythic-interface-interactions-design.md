# Mythic Interface Interactions — Design

**Date:** 2026-12-30  
**Status:** Approved by the user

## Intent
Give Ochre Foundry's portal and Ochre ID account area a coherent, culturally grounded interaction layer without changing the authentication model or adding paid services/dependencies.

## Approved approach
Use the existing static HTML, CSS and JavaScript stack. Extend the shared layout for the day/night control, scroll progress and page-level loading shell; extend the newsroom search locally; extend Ochre ID's existing account forms for password guidance and step progress. Avoid a new framework or third-party animation package.

## User-visible behavior
- The theme control transitions between a sun/day state and a moon/night state, using restrained Turkic steppe and Ulukayin-inspired geometry. Persist the existing theme preference.
- The newsroom search begins as a compact search affordance and expands into a usable field on activation; Escape and an explicit close action collapse it without losing accessibility.
- Each password field can reveal/conceal its value with an animated icon/state. The new-password field shows a live strength meter and concise, bilingual requirements (12+ characters, upper/lowercase, number and symbol). The meter is advisory; the existing server-side auth policy remains authoritative.
- Account progress uses numbered circular markers, a connecting line that fills with progress, and a check mark for each completed step. Keep the existing three-step signup flow and its step semantics.
- While the portal data or account session is initializing, show lightweight layout-matched skeletons, then remove them on success or error so content and error states remain reachable.
- A slim right-edge scroll indicator uses a subtle world-tree / root-line motif, updates with document scroll progress and does not interfere with pointer or keyboard interaction.

## Constraints
- Keep the existing Ochre Foundry black/ivory/ochre palette and Turkish/English localization.
- Preserve the current Supabase Auth flow and server-side password handling. Do not collect, persist, log or transmit passwords except through the existing authenticated password-change request.
- No new dependencies, paid services, fabricated account features or content.
- Respect `prefers-reduced-motion`, keyboard operation, accessible names/live status and mobile safe areas.
- Keep the standalone Kokvara Oath legacy route and its separate art direction intact.

## Alternatives considered
1. Add a UI framework or animation library: rejected because the portal is static and existing CSS/JS can deliver these transitions with less payload and no dependency.
2. Build custom components independently on every page: rejected because theme, skeleton and scroll behavior should remain consistent across shared pages.
3. Extend the existing shared layout and account-specific modules: selected because it reuses current structure, preserves the auth boundary and limits regressions.

## Acceptance criteria
- Theme transition has distinct day/night icon states, persists, and becomes non-animated under reduced motion.
- Search expands/collapses by keyboard and pointer; filtering still works.
- Password visibility toggles both password fields; strength guidance updates live and does not weaken server validation.
- Completed progress steps display checks and the connector fill matches the active step.
- Skeletons are visible during initialization and reliably removed after success/failure.
- Scroll indicator reflects scroll progress, is decorative/non-interactive and hidden when no scroll range exists.
- New and existing Node tests pass; JavaScript parses and CSS braces are balanced.
- Browser screenshot QA is reported separately from source tests and is not claimed unless performed.
