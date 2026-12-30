# Ochre Foundry — Premium Studio Portal Design Specification

## Product goal
Turn the current portal into a coherent, premium independent-game-studio website that works cleanly on desktop, Android and narrow mobile screens. The site must make Ochre Foundry's identity clear, make Kokvara Oath the primary game showcase, and provide dependable navigation to development updates, the founder, contact and Ochre ID.

## Audience and primary actions
- Players: discover Kokvara Oath, understand its development status and follow updates.
- Visitors/press: understand the studio, its creative direction and official channels.
- Existing players: reach Ochre ID and manage their account without mistaking planned services for live ones.

## Design direction
- Editorial-cinematic studio identity: near-black forest charcoal, parchment typography, restrained copper/amber accents, fine borders and selective atmospheric lighting.
- Desktop: one horizontal global header; no duplicate sidebar navigation; generous but controlled content width; clear visual hierarchy; no overlapping controls.
- Tablet/desktop-mode Android: collapse the global navigation before available width becomes constrained.
- Mobile: compact brand/account/settings/menu header; full-height, scrollable navigation sheet; touch targets at least 44px; safe-area aware.
- Typography: restrained serif display headings with highly legible system sans-serif body text.
- Motion: short, purposeful transitions only; honor prefers-reduced-motion.
- Existing licensed/local game and wolf/tree artwork only; no invented screenshots or fake testimonials.

## Information architecture
1. Studio home: concise studio positioning, clear route to the game showcase, development status and official channels.
2. Worlds: Kokvara Oath as the featured world; additional projects are not represented by empty placeholder cards.
3. Development log: real published announcements only; compact empty state if there is no content.
4. Games: in-development status and target platforms; no fake download or play links.
5. Founder: Ufuk Yusuf Bükük, Founder & Game Director; no anonymous skeleton team cards.
6. Contact: verified social channels; do not invent an email address.
7. Player account: separate Ochre ID route using the already deployed username/password Edge Function flow.
8. Settings drawer: supported language selection (Turkish/English), appearance and accessibility preferences. Do not offer untranslated languages as if they are supported.

## Functional requirements
- One source of truth for global navigation across the homepage and standalone pages.
- All links navigate to real routes or valid in-page sections.
- Language preference persists and is synchronized across pages.
- Settings drawer and mobile menu expose correct ARIA state, keyboard dismissal, focus restoration and background scroll locking.
- Missing announcement/game data produces a useful empty state, never a blank oversized panel.
- Unavailable game downloads, store pages and play actions are hidden or clearly marked unavailable.
- Account page uses username/password, one-time recovery codes and the current Edge Function contract; no email-only magic-link flow.
- Keep /games/kokvara-oath/ accessible as a real page; legacy child routes may redirect to valid destinations.

## Technical constraints
- Static HTML/CSS/JavaScript on Cloudflare Pages; output remains site/.
- No framework migration, paid API, analytics or tracking dependency.
- Preserve existing Supabase project, tables and deployed Edge Function; do not invent account features or change game-repo code.
- Maintain canonical metadata, structured data, robots and sitemap consistency.
- Do not publish release dates, downloads, services, team members or contact addresses that have not been verified.

## Acceptance criteria
- Header never overlaps at 1440, 1280, 1024, 820, 430 and 360 CSS-pixel widths.
- One visible primary navigation system; no icon/text collisions.
- Settings language control works and persists across navigation.
- Homepage, Worlds, Development Log, Games, Founder, Contact and Account routes load without broken assets or dead links.
- No blank team placeholders, fake project cards or disabled-looking fake download actions.
- /games/kokvara-oath/ serves the game page and is present in the sitemap.
- Account uses the deployed username/password auth flow and server-side auth actions.
- Existing tests pass and new portal contract tests pass.
- Cloudflare PR preview is visually inspected before any production promotion.
