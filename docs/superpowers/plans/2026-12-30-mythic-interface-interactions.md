# Mythic Interface Interactions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the approved mythic theme, search, password, account-progress, loading and scroll interactions to the Ochre Foundry portal.

**Architecture:** Keep shared visual behavior in the shared layout and global theme layer; keep newsroom filtering in the app module; keep account password/progress behavior in the Ochre ID module. Use a small pure password-strength helper in the existing auth-core module and native Node tests.

**Tech Stack:** Static HTML, CSS, browser JavaScript, Node.js built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-30-mythic-interface-interactions-design.md`

## Global Constraints
- Preserve the current Supabase Auth request path and server-side password validation.
- Do not add runtime dependencies or paid services.
- Preserve Turkish/English behavior and current page routes.
- Respect reduced motion, keyboard accessibility and mobile viewport constraints.
- Do not merge or deploy to production as part of this task.

## Review Focus
- Empty or short password input must not be reported as strong; test the minimum length and all character classes.
- Password reveal controls must not submit the form or change the value; test both inputs have independent toggles.
- Search expansion must not break filtering or leave focus trapped; test the open/close hooks and Escape handler.
- Skeleton removal must occur after both successful and failed initialization; test the ready/failure cleanup path.
- Scroll progress must not divide by zero on short pages; test the no-scroll-range guard.

---

### Task 1: Add failing contract and password-strength tests

**Files:**
- Create: `tests/portal-ui-enhancements.test.mjs`
- Modify: `tests/ochre-id-auth-core.test.mjs`
- Inspect: `site/assets/ochre-id-auth-core.mjs`

**Interfaces:**
- Add `getPasswordStrength(value)` to the auth-core module. It returns `{ score, label }`, where score is 0–4 and label is one of `weak`, `fair`, `good`, `strong`.
- Tests cover 12-character minimum and four character classes; UI source contracts cover all new behavior hooks.

- [x] Write tests for password-strength boundaries and markup/interaction contracts.
- [ ] Run `node --test tests/ochre-id-auth-core.test.mjs tests/portal-ui-enhancements.test.mjs`; execution remains pending because the available runtime cannot clone/fetch the repository and no Actions workflow was started.

### Task 2: Implement shared mythic theme, search expansion and scroll progress

**Files:**
- Modify: `site/assets/shared-layout.js`
- Modify: `site/assets/shared-layout.css`
- Modify: `site/assets/ochre-global-theme.css`
- Modify: `site/assets/ochre-app.js`
- Modify: `site/assets/ochre-app.css`
- Modify: `site/index.html`

**Interfaces:**
- Shared layout owns the theme toggle icon state and the `#of-scroll-progress` element.
- Newsroom search uses `#announcement-search-toggle`, `#announcement-search-panel` and `aria-expanded`; the existing `#announcement-search` remains the filtering input.
- App loading state uses `#of-app-skeleton` and the `is-ready`/ `is-error` body state.

- [x] Implement sun/moon SVG state transition and reduced-motion-safe CSS.
- [x] Add search expand/collapse, Escape, focus and close behavior without changing filter semantics.
- [x] Add a passive, requestAnimationFrame-throttled scroll-progress update with a no-scroll-range guard and mythic tree/root visual treatment.
- [x] Add layout-matched portal skeleton and clear it after async initialization on both success and failure.
- [ ] Run the targeted test file and full `node --test` suite; not executed in this environment.

### Task 3: Implement Ochre ID password guidance and numbered progress

**Files:**
- Modify: `site/account/index.html`
- Modify: `site/assets/ochre-id.js`
- Modify: `site/assets/ochre-account.css`
- Modify: `site/assets/ochre-id-auth-core.mjs`

**Interfaces:**
- Both password fields get independent `data-password-toggle` controls.
- Strength output uses `#password-strength` and `data-password-rule` requirement markers.
- Existing `setAuthStep(step)` remains the single progress-state entry point; the visual circle/connector reflects its `is-current` and `is-complete` classes.
- Account loading state uses `#of-account-skeleton`; remove it after session/profile initialization resolves, including error paths.

- [x] Implement password-strength helper; strength boundaries were evaluated directly in the available JavaScript runtime.
- [x] Add accessible show/hide controls, animated state, live strength meter and bilingual requirement notes.
- [x] Convert step markers to numbered circles with a filling connector and completed check marks.
- [x] Add account skeleton state and clear it on sign-out, MFA, profile error, success and rejected initialization paths.
- [ ] Run targeted tests and full `node --test` suite; not executed in this environment.

### Task 4: Update project memory and verify source

**Files:**
- Modify: `SITE_MEMORY.md`
- Verify: all changed JavaScript/CSS/HTML and tests.

- [x] Add a dated change-log entry that distinguishes source verification from browser QA.
- [x] JavaScript parser checks, CSS brace checks, duplicate-ID checks and direct password-strength boundary checks passed; the Node test runner remains pending.
- [ ] Review the final diff and open a PR against `ochre-foundry-portal`; do not merge or deploy. Browser screenshot QA is also pending.
