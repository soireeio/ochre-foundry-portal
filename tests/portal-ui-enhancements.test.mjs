import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getPasswordStrength } from "../site/assets/ochre-id-auth-core.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("password strength requires length and all four character groups for strong", () => {
  assert.deepEqual(getPasswordStrength(""), { score: 0, label: "weak" });
  assert.equal(getPasswordStrength("short").label, "weak");
  assert.equal(getPasswordStrength("longpassword12").label, "fair");
  assert.equal(getPasswordStrength("Longpassword12").score, 3);
  assert.deepEqual(getPasswordStrength("Longpassword12!"), { score: 4, label: "strong" });
});

test("shared theme keeps both sun and moon states with the Ulukayin ornament", async () => {
  const source = await read("../site/assets/shared-layout.js");
  assert.match(source, /of-theme-icon-moon/);
  assert.match(source, /of-theme-icon-sun/);
  assert.match(source, /of-theme-ornament/);
  assert.match(source, /of-scroll-progress/);
});

test("newsroom search is expandable and retains its filter input", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  assert.match(html, /id="announcement-search-toggle"/);
  assert.match(html, /id="announcement-search-panel"/);
  assert.match(html, /id="announcement-search"/);
  assert.match(script, /announcement-search-toggle/);
  assert.match(script, /event\.key\s*===\s*"Escape"/);
});

test("account password fields have independent visibility and strength guidance", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  assert.equal((html.match(/data-password-toggle/g) || []).length, 5);
  assert.match(html, /id="password-strength"/);
  assert.equal((html.match(/data-password-rule=/g) || []).length, 5);
  assert.match(script, /getPasswordStrength/);
  assert.match(script, /data-password-toggle/);
});

test("account progress uses numbered completion states and skeletons clear on readiness", async () => {
  const html = await read("../site/account/index.html");
  const script = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(html, /id="of-account-skeleton"/);
  assert.match(script, /setAuthStep\(3\)/);
  assert.match(script, /finishAccountLoading/);
  assert.match(css, /\.auth-steps::before/);
  assert.match(script, /marker\.textContent = complete \? "✓"/);
});

test("portal skeleton clears after data initialization and scroll progress is motion-safe", async () => {
  const html = await read("../site/index.html");
  const script = await read("../site/assets/ochre-app.js");
  const sharedCss = await read("../site/assets/shared-layout.css");
  const appCss = await read("../site/assets/ochre-app.css");
  assert.match(html, /id="of-app-skeleton"/);
  assert.match(script, /of-app-skeleton/);
  assert.match(script, /finally/);
  assert.match(sharedCss, /of-scroll-progress/);
  assert.match(sharedCss, /of-global-skeleton/);
  assert.match(sharedCss, /prefers-reduced-motion/);
  assert.match(await read("../site/assets/shared-layout.js"), /of-global-skeleton/);
  assert.match(appCss, /ofSkeletonShimmer/);
});



test("theme changes avoid page-wide color transitions and keep only the icon motion", async () => {
  const theme = await read("../site/assets/ochre-global-theme.css");
  const shared = await read("../site/assets/shared-layout.css");
  assert.doesNotMatch(theme, /transition:background-color\s*\.32s/);
  assert.match(shared, /of-theme-icon\{[^}]*transition:transform \.18s ease-out,opacity \.12s linear/);
  assert.match(shared, /of-theme-toggle\{[^}]*contain:paint/);
});

test("account page removes the repeated studio introduction and ecosystem rail", async () => {
  const html = await read("../site/account/index.html");
  const shared = await read("../site/assets/shared-layout.css");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(html, /<body class="of-account-page">/);
  assert.doesNotMatch(html, /OCHRE FOUNDRY \/ OYUNCU EKOSİSTEMİ|Tek hesap\.<br|Bütün dünyalar\.|ecosystem-rail/);
  assert.match(shared, /body\.of-account-page \.of-brand-copy\{display:none!important\}/);
  assert.match(css, /body\.of-account-page \.account-layout\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
});


test("preference toast clears the bottom navigation and has a distinct exit state", async () => {
  const shared = await read("../site/assets/shared-layout.css");
  const script = await read("../site/assets/shared-layout.js");
  assert.match(shared, /bottom:calc\(88px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(shared, /\.of-settings-toast\.is-leaving\{[^}]*opacity:0/);
  assert.match(script, /settingsToast\.classList\.add\("is-leaving"\)/);
  assert.match(script, /settingsToastHideTimer/);
});

test("settings gear is centered and scroll progress avoids layout reads on every scroll frame", async () => {
  const shared = await read("../site/assets/shared-layout.css");
  const script = await read("../site/assets/shared-layout.js");
  assert.match(shared, /\.of-settings-trigger\{[^}]*align-items:center/);
  assert.match(shared, /\.of-settings-trigger svg\{[^}]*margin:auto/);
  assert.match(script, /scrollProgressRange = Math\.max\(root\.scrollHeight, document\.body\.scrollHeight\) - window\.innerHeight/);
  assert.match(script, /scrollProgressFill\.style\.transform = "scaleY\("/);
  assert.doesNotMatch(script, /const updateScrollProgress = \(\) => \{[\s\S]{0,300}root\.scrollHeight/);
});


test("account progress aligns each numbered step and marks completed steps green", async () => {
  const script = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-account.css");
  assert.match(script, /marker\.textContent = complete \? "✓" : String\(index \+ 1\)/);
  assert.match(css, /\.auth-steps li\{[^}]*align-items:center;[^}]*text-align:center/);
  assert.match(css, /\.auth-steps li\.is-complete>\.auth-step-marker\{[^}]*#(?:3f8f62|398b5a|2f855a)/i);
  assert.match(css, /--auth-step-progress/);
});

test("preference toast sits clear of the mobile menu and animates in and out", async () => {
  const css = await read("../site/assets/shared-layout.css");
  assert.match(css, /\.of-settings-toast\{[\s\S]*?bottom:calc\(112px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /@media\(max-width:767px\)\{[\s\S]*?\.of-settings-toast\{bottom:calc\(98px \+ env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /\.of-settings-toast\.is-visible\{[^}]*animation:settingsToastIn/);
  assert.match(css, /\.of-settings-toast\.is-leaving\{[^}]*opacity:0/);
});

test("settings gear uses a centered symmetrical icon and scroll indicator remains paint-contained", async () => {
  const script = await read("../site/assets/shared-layout.js");
  const css = await read("../site/assets/shared-layout.css");
  assert.match(script, /M19\.96 10\.02 L21\.85 10\.26[\s\S]*?circle cx="12" cy="12"/);
  assert.match(css, /\.of-settings-trigger\{[^}]*place-items:center/);
  assert.match(css, /\.of-scroll-progress\{[^}]*contain:layout paint style/);
  assert.match(script, /const updateScrollProgress = \(\) => \{[\s\S]*?scrollProgressFill\.style\.transform = "scaleY\("/);
  assert.doesNotMatch(script, /const updateScrollProgress = \(\) => \{[\s\S]{0,500}(?:scrollHeight|getBoundingClientRect)/);
});


test("account progress labels sit below centered markers and scroll fill reaches the exact track boundary", async () => {
  const accountCss = await read("../site/assets/ochre-account.css");
  const sharedCss = await read("../site/assets/shared-layout.css");
  const sharedJs = await read("../site/assets/shared-layout.js");
  assert.match(accountCss, /\.auth-steps li\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
  assert.match(accountCss, /\.auth-steps li>\.auth-step-marker\{[^}]*grid-row:auto/);
  assert.match(sharedCss, /\.of-scroll-progress-fill\{[^}]*height:auto;max-height:none;bottom:22px/);
  assert.match(sharedJs, /scrollProgress\.style\.setProperty\("--of-scroll-progress", String\(progress\)\)/);
  assert.match(sharedCss, /\.of-scroll-progress-root\{[^}]*bottom:3px/);
});


test("signed-out account shortcuts focus the current username field", async () => {
  const html = await read("../site/account/index.html");
  assert.match(html, /document\.querySelector\('#auth-username'\)\?\.focus/);
  assert.doesNotMatch(html, /document\.querySelector\('#email'\)\?\.focus/);
});


test("Ochre ID redesign keeps auth separate and exposes five responsive account tabs", async () => {
  const html = await read("../site/account/index.html");
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(html, /ochre-id-redesign\.css/);
  assert.match(html, /ochre-id-redesign\.js/);
  for (const tab of ["Profil", "Güvenlik", "Oyunlar", "Arkadaşlar", "Bulut"]) assert.ok(ui.includes('"' + tab + '"'));
  assert.match(ui, /id-confirm-yes/);
  assert.match(ui, /id-confirm-no/);
  assert.match(ui, /ochre-id-avatar/);
  assert.match(ui, /ochre-id-country/);
  assert.match(ui, /Oyun verisi bağlanınca dolacak/);
  assert.match(ui, /presence servisi bağlı değil/);
  assert.doesNotMatch(ui, /createClient|auth\.signUp|auth\.signIn/);
  assert.match(css, /#101014/);
  assert.match(css, /#18181c/);
  assert.match(css, /#20232a/);
  assert.match(css, /#d9a441/);
  assert.match(css, /#35b350/);
  assert.match(css, /#f85149/);
  assert.match(css, /@media\(max-width:420px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /position:\s*sticky/);
});


test("Ochre ID mobile navigation hides while signed out and avatar cancel clears pending confirmation", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /mobile\.hidden=passport\.hidden/);
  assert.match(ui, /modal\.hidden=true;hideConfirm\(\)/);
  assert.match(ui, /platformPlan/);
  assert.match(ui, /id-friend-group/);
  assert.match(css, /\.id-mobile-nav\[hidden\]\{display:none!important\}/);
});


test("Ochre ID page disables the shared sticky header and floating scroll rail", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /#of-site-header\{position:static!important/);
  assert.match(css, /\.of-scroll-progress\{display:none!important\}/);
});


test("Ochre ID tabs are keyboard-accessible and expose correct tab semantics", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /nav\.setAttribute\("role","tablist"\)/);
  assert.match(ui, /b\.setAttribute\("role","tab"\)/);
  assert.match(ui, /p\.setAttribute\("role","tabpanel"\)/);
  assert.match(ui, /ArrowRight/);
  assert.match(ui, /ArrowLeft/);
  assert.match(ui, /aria-selected/);
});

test("Ochre ID avatar confirmation stays above the modal and mobile navigation", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /\.id-confirm-bar\{position:fixed;z-index:70/);
  assert.match(css, /\.id-avatar-sheet\{[^}]*height:100dvh;max-height:100dvh/);
  assert.match(css, /\.id-tab-button:focus-visible/);
  assert.match(css, /\.id-mobile-tab:focus-visible/);
});

test("Ochre ID friend grouping handles Turkish and English labels without inventing presence", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /INCOMING REQUEST\|GELEN İSTEK/);
  assert.match(ui, /id-presence-dot/);
  assert.match(ui, /Çevrimiçi durumu bağlı değil/);
  assert.match(css, /\.id-presence-dot/);
});


test("Ochre ID game detail uses only recorded session data and has a close action", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /id-game-playtime/);
  assert.match(ui, /id-game-last-played/);
  assert.match(ui, /id-game-return/);
  assert.match(ui, /activity-row/);
});


test("Ochre ID browser QA covers desktop, 390px mobile and real confirmation interactions", async () => {
  const script = await read("../tests/ochre-id-browser-qa.mjs");
  const workflow = await read("../.github/workflows/ochre-id-tests.yml");
  assert.match(script, /google-chrome/);
  assert.match(script, /Page\.captureScreenshot/);
  assert.match(script, /390/);
  assert.match(script, /id-confirm-yes/);
  assert.match(script, /id-confirm-no/);
  assert.match(workflow, /node tests\/ochre-id-browser-qa\.mjs/);
});


test("Ochre ID profile meta stays grouped and the legacy save button cannot bypass confirmation", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /countrySelect=make\("select","id-country-select"\)/);
  assert.match(ui, /countrySelect\.id="id-country-select"/);
  assert.match(ui, /countryLabel\.htmlFor="id-country-select"/);
  assert.match(ui, /mobile\.id="id-mobile-nav"/);
  assert.match(ui, /identityCopy\.prepend\(meta\)/);
  assert.match(css, /\.id-profile-edit-form \.id-hidden-save\{display:none!important\}/);
  assert.match(css, /\.id-country-line\{display:flex;flex-wrap:wrap/);
});


test("Ochre ID game library renders a horizontal recent-played shelf and honest cover panels", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(ui, /id-recent-track/);
  assert.match(ui, /id-game-cover/);
  assert.match(ui, /kokvara-hero-background\.png/);
  assert.match(ui, /id-game-action/);
  assert.match(ui, /\/games\/kokvara-oath\//);
  assert.match(ui, /Kapak görseli hazırlanıyor/);
  assert.match(css, /\.id-recent-track\{display:flex/);
  assert.match(css, /\.id-game-cover\{/);
});


test("Ochre ID country selector includes a full ISO country list with localized flag labels", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /countryCodes/);
  assert.match(ui, /Intl\.DisplayNames/);
  assert.match(ui, /flagFor/);
  assert.match(ui, /countrySelect\.innerHTML/);
});

test("Ochre ID profile privacy, public directory and player blocks are enforced in the migration", async () => {
  const migration = await read("../supabase/migrations/20261230190000_ochre_id_platform_suite.sql");
  assert.match(migration, /ochre_player_directory/);
  assert.match(migration, /ochre_profiles_select_visible/);
  assert.match(migration, /profile_visibility in \('public','friends','private'\)/);
  assert.match(migration, /ochre_player_blocks/);
  assert.match(migration, /allow_friend_requests/);
  assert.match(migration, /private\.sync_ochre_player_directory/);
  assert.match(migration, /not exists \(\s*select 1 from public\.ochre_player_blocks/s);
});

test("Ochre ID presence is opt-in and cloud quota is enforced by Postgres", async () => {
  const migration = await read("../supabase/migrations/20261230190000_ochre_id_platform_suite.sql");
  assert.match(migration, /show_presence = true/);
  assert.match(migration, /ochre_player_presence/);
  assert.match(migration, /120 seconds/);
  assert.match(migration, /ochre_enforce_cloud_quota/);
  assert.match(migration, /10485760/);
  assert.match(migration, /ochre_cloud_usage/);
});

test("Ochre ID device session controls are server-verified and protect the current session", async () => {
  const edge = await read("../supabase/functions/ochre-id-auth/index.ts");
  const migration = await read("../supabase/migrations/20261230190000_ochre_id_platform_suite.sql");
  assert.match(edge, /currentUserFromRequest\(req\)/);
  assert.match(edge, /requireMfaAssurance\(auth\)/);
  assert.match(edge, /ochre_list_auth_sessions/);
  assert.match(edge, /ochre_revoke_auth_session/);
  assert.match(edge, /sessionId === auth\.sessionId/);
  assert.match(migration, /request\.jwt\.claim\.role/);
  assert.match(migration, /grant execute on function public\.ochre_list_auth_sessions\(uuid\) to service_role/);
});

test("Ochre ID profile controls persist server-side and security/cloud panels use real services", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const auth = await read("../site/assets/ochre-id.js");
  assert.match(ui, /update\(\{avatar_key:selectedAvatar\}\)/);
  assert.match(ui, /country_code:code\|\|null/);
  assert.match(ui, /profile_visibility/);
  assert.match(ui, /show_game_activity/);
  assert.match(ui, /allow_friend_requests/);
  assert.match(ui, /ochreIDCall\("list_sessions"/);
  assert.match(ui, /ochreIDCloudUsage/);
  assert.match(auth, /ochre_player_directory/);
  assert.match(auth, /ochre_player_blocks/);
  assert.match(auth, /ochre_player_presence/);
  assert.match(auth, /ochreIDPresencePoller/);
  assert.match(auth, /clearInterval\(window\.ochreIDPresencePoller\)/);
});

test("Ochre ID presence stops on sign-out and MFA audit events are state-verified", async () => {
  const auth = await read("../site/assets/ochre-id.js");
  const edge = await read("../supabase/functions/ochre-id-auth/index.ts");
  assert.match(auth, /ochreIDPresenceTimer\)\s*\{\s*clearInterval/);
  assert.match(auth, /record_mfa_event/);
  assert.match(edge, /action === "record_mfa_event"/);
  assert.match(edge, /mfa_state_mismatch/);
  assert.match(edge, /recordSecurityEvent\(auth\.user\.id, eventType/);
});

test("Ochre ID directory exposes only minimal player identity and respects presence privacy", async () => {
  const migration = await read("../supabase/migrations/20261230190000_ochre_id_platform_suite.sql");
  const auth = await read("../site/assets/ochre-id.js");
  assert.match(migration, /show_presence boolean not null default false/);
  assert.match(migration, /new\.show_presence and new\.profile_visibility <> 'private'/);
  assert.match(migration, /ochre_player_directory_select_unblocked/);
  assert.match(auth, /ochre_player_directory/);
  assert.match(auth, /profile\?\.show_presence === true/);
});

test("Ochre ID data export includes privacy, security history and cloud usage", async () => {
  const auth = await read("../site/assets/ochre-id.js");
  assert.match(auth, /blocked_players: blocks\.error/);
  assert.match(auth, /security_events: securityEvents\.error/);
  assert.match(auth, /cloud_usage: cloudUsage\.error/);
});

test("Ochre ID account deletion requires reauthentication and removes the Auth user", async () => {
  const edge = await read("../supabase/functions/ochre-id-auth/index.ts");
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(edge, /action === "delete_account"/);
  assert.match(edge, /requireMfaAssurance\(auth\)/);
  assert.match(edge, /signInWithPassword\(\{ email: handle\.login_email, password: String\(body\.password\) \}\)/);
  assert.match(edge, /admin\.auth\.admin\.deleteUser\(auth\.user\.id\)/);
  assert.match(ui, /id-delete-phrase/);
  assert.match(ui, /delete_account/);
});

test("Ochre ID friend requests and responses have only the required table privileges", async () => {
  const migration = await read("../supabase/migrations/20261230190000_ochre_id_platform_suite.sql");
  assert.match(migration, /grant insert on public\.ochre_friends to authenticated/);
  assert.match(migration, /grant update \(status\) on public\.ochre_friends to authenticated/);
  assert.match(migration, /ochre_friends_insert_requester/);
});

test("Ochre ID workspace starts higher and keeps tab and action controls geometrically aligned", async () => {
  const css = await read("../site/assets/ochre-id-redesign.css");
  assert.match(css, /\.account-layout\{padding:10px 0 110px/);
  assert.match(css, /\.id-workspace-shell\{grid-template-columns:176px minmax\(0,1fr\);gap:28px/);
  assert.match(css, /\.id-tab-button\{justify-content:flex-start;min-height:48px/);
  assert.match(css, /\.id-tab-button svg\{[^}]*display:block/);
  assert.match(css, /\.id-mobile-tab\{min-height:52px/);
  assert.match(css, /\.id-workspace-shell button:not\(\.id-tab-button\)/);
  assert.match(css, /\.id-workspace-shell :is\(button,input,select,textarea\):focus-visible/);
  assert.match(css, /\.id-profile-settings>\.id-save-privacy/);
  assert.match(css, /\.friend-search-row\{[^}]*align-items:stretch/);
});


test("Player Passport profile uses a premium identity showcase and real metrics only", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  const css = await read("../site/assets/ochre-id-redesign.css");
  const html = await read("../site/account/index.html");
  assert.match(ui, /\["#stat-games","Oyun"\]/);
  assert.match(ui, /\["#stat-playtime","Oynama süresi"\]/);
  assert.match(ui, /\["#stat-achievements","Başarım"\]/);
  assert.doesNotMatch(ui, /Toplam Ölüm/);
  assert.match(ui, /id-profile-bio-preview/);
  assert.match(ui, /profileHandle\.textContent="@"+p\.username/);
  assert.match(ui, /Avatar tercihin Ochre ID profiline kaydedilir/);
  assert.match(css, /\.id-profile-hero\{[\s\S]*?min-height:248px/);
  assert.match(css, /\.id-profile-cover\{[\s\S]*?height:164px/);
  assert.match(css, /\.id-stat-grid\{[\s\S]*?grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
  assert.match(css, /@media\(max-width:420px\)/);
  assert.match(html, /ochre-id-redesign\.css\?v=20261230-3/);
  assert.match(html, /ochre-id-redesign\.js\?v=20261230-2/);
});

test("Player Passport profile preview follows saved bio and hides empty bio", async () => {
  const ui = await read("../site/assets/ochre-id-redesign.js");
  assert.match(ui, /const bioText=String\(p\.bio\|\|""\)\.trim\(\)/);
  assert.match(ui, /profileBioPreview\.hidden=!bioText/);
  assert.match(ui, /profileBioPreview\.textContent=bioText/);
});
