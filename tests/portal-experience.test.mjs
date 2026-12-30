import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";
import vm from "node:vm";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (file) => readFile(path.join(repoRoot, file), "utf8");

test("home page is an editorial studio landing page with real local artwork", async () => {
  const home = await read("site/index.html");
  assert.match(home, /id="of-site-header"/);
  assert.match(home, /\/assets\/shared-layout\.js/);
  assert.match(home, /hero-wolf-mark/);
  assert.match(home, /showcase-emblem/);
  assert.match(home, /class="showcase-content reveal"/);
  assert.match(home, /kokvara-main-menu-stage\.svg/);
  assert.match(home, /kokvara-alp-stage\.svg/);
  assert.match(home, /ulukayin-tree-mark\.svg/);
  assert.match(home, /ochre-reveal\.js/);
  assert.doesNotMatch(home, /concept-[123]\.jpg/);
  assert.doesNotMatch(home, /<nav[^>]+class="primary-nav"/);
  assert.doesNotMatch(home, /id="language-toggle"|class="lang"/);
  for (const asset of ["ochre-wolf-crest.svg","ulukayin-tree-mark.svg","kokvara-main-menu-stage.svg","kokvara-alp-stage.svg","shared-layout.js","shared-layout.css","ochre-landing-finish.css","ochre-reveal.js"]) {
    await read("site/assets/" + asset);
  }
});

test("shared shell has meaningful routes, responsive collapse and accessible settings", async () => {
  const js = await read("site/assets/shared-layout.js");
  const css = await read("site/assets/shared-layout.css");
  for (const route of ["/studio/","/games/","/devlog/","/founder/","/contact/","/account/"]) assert.ok(js.includes(route), "missing route " + route);
  assert.match(js, /of-settings-panel/);
  assert.match(js, /data-set-language="tr"/);
  assert.match(js, /data-set-language="en"/);
  assert.match(js, /ochre-language-change/);
  assert.match(js, /Escape/);
  assert.match(js, /aria-expanded/);
  assert.match(js, /aria-hidden/);
  assert.match(js, /focusables/);
  assert.match(css, /max-width:1100px/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /of-global-nav\.is-open/);
  for (const page of [
    "site/index.html",
    "site/studio/index.html",
    "site/games/index.html",
    "site/games/kokvara-oath/index.html",
    "site/games/kokvara-oath/world/index.html",
    "site/games/kokvara-oath/characters/index.html",
    "site/games/kokvara-oath/mythology/index.html",
    "site/games/kokvara-oath/download/index.html",
    "site/devlog/index.html",
    "site/founder/index.html",
    "site/contact/index.html",
    "site/launcher/index.html",
    "site/account/index.html",
    "site/404.html"
  ]) {
    const html = await read(page);
    assert.match(html, /id="of-site-header"/, page + " missing shared header mount");
    assert.match(html, /shared-layout\.js/, page + " missing shared header script");
  }
});

test("language controls live only in the shared settings drawer", async () => {
  for (const file of ["site/index.html","site/account/index.html","site/games/index.html","site/founder/index.html","site/launcher/index.html"]) {
    const html = await read(file);
    assert.doesNotMatch(html, /id="language-toggle"|class="lang"/, file + " has an old language control");
  }
  const auth = await read("site/assets/ochre-id.js");
  assert.doesNotMatch(auth, /language-toggle/);
  assert.match(auth, /ochre-language-change/);
});

test("Ochre ID exposes two primary account tabs and secondary recovery paths", async () => {
  const page = await read("site/account/index.html");
  const tabBlock = page.match(/<div class="auth-mode-switch"[\s\S]*?<\/div>/);
  assert.ok(tabBlock, "primary account tabs missing");
  assert.equal((tabBlock[0].match(/data-auth-mode=/g) || []).length, 2);
  assert.match(page, /id="auth-secondary-links"/);
  assert.match(page, /data-auth-mode="recover"/);
  assert.match(page, /data-auth-mode="legacy"/);
  assert.match(page, /minlength="8"/);
  assert.doesNotMatch(page, /minlength="12"/);
  const auth = await read("site/assets/ochre-id.js");
  assert.match(auth, /invokeAuth\("change_password", \{ username, new_password: password \}, true\)/);
  assert.match(auth, /validatePassword\(password\)/);
  assert.match(auth, /secondaryLinks\.hidden/);
  assert.match(auth, /ochre-language-change/);
  assert.doesNotMatch(auth, /12–72/);
  assert.doesNotMatch(auth, /password\.length\s*<\s*12/);
  const core = await read("site/assets/ochre-id-auth-core.mjs");
  const edgeFunction = await read("supabase/functions/ochre-id-auth/index.ts");
  assert.match(edgeFunction, /if \(!username && action !== "generate_recovery_codes"\)/);
  assert.match(edgeFunction, /action === "change_password"/);
  assert.match(core, /passwordPolicyError/);
  assert.match(core, /72/);
});

test("game catalog and secondary pages do not use broken language-toggle scripts", async () => {
  const games = await read("site/games/index.html");
  assert.doesNotMatch(games, /language-toggle/);
  assert.match(games, /supported account features/);
  assert.doesNotMatch(games, /arkadaşlarını ve desteklenen oyun kayıtlarını/);
  const founder = await read("site/founder/index.html");
  const launcher = await read("site/launcher/index.html");
  assert.doesNotMatch(founder, /language-toggle/);
  assert.doesNotMatch(launcher, /language-toggle/);
  const studio = await read("site/studio/index.html");
  const devlog = await read("site/devlog/index.html");
  assert.match(studio, /ochre-reveal\.js/);
  assert.match(devlog, /ochre-reveal\.js/);
  assert.match(devlog, /29 ARALIK 2026/);
});

test("game routes remain real pages and sitemap excludes private account pages", async () => {
  const redirects = await read("site/_redirects");
  const sitemap = await read("site/sitemap.xml");
  assert.match(redirects, /^\/platform \/account\/ 301/m);
  assert.match(redirects, /^\/world \/games\/kokvara-oath\/world\/ 301/m);
  assert.doesNotMatch(redirects, /^\/games(?:\/kokvara-oath)?\/?\s+\/(?:#|$)/m);
  for (const route of ["/games/","/games/kokvara-oath/","/games/kokvara-oath/world/","/games/kokvara-oath/characters/","/games/kokvara-oath/mythology/","/games/kokvara-oath/download/","/devlog/","/founder/","/contact/"]) {
    assert.ok(sitemap.includes(route), "sitemap missing " + route);
  }
  assert.doesNotMatch(sitemap, /\/account\//);
  const notFound = await read("site/404.html");
  assert.match(notFound, /id="of-site-header"/);
  assert.match(notFound, /shared-layout\.js/);
});

test("security headers and the applied password-change rate-limit migration are versioned", async () => {
  const headers = await read("site/_headers");
  assert.match(headers, /X-Content-Type-Options: nosniff/);
  assert.match(headers, /X-Frame-Options: DENY/);
  assert.match(headers, /Referrer-Policy: strict-origin-when-cross-origin/);
  assert.match(headers, /Content-Security-Policy-Report-Only/);
  const migration = await read("supabase/migrations/20261230011212_ochre_auth_change_password_rate_limit.sql");
  assert.match(migration, /change_password/);
  assert.match(migration, /revoke all on function/);
  assert.match(migration, /grant execute on function .* to service_role/);
});

test("shared browser scripts parse without syntax errors", async () => {
  const shell = await read("site/assets/shared-layout.js");
  const reveal = await read("site/assets/ochre-reveal.js");
  assert.doesNotThrow(() => new vm.Script(shell, { filename: "shared-layout.js" }));
  assert.doesNotThrow(() => new vm.Script(reveal, { filename: "ochre-reveal.js" }));
});

test("public copy avoids claiming the launcher is ready or account security is a user-facing vendor feature", async () => {
  const launcher = await read("site/launcher/index.html");
  const account = await read("site/account/index.html");
  assert.match(launcher, /Planlanan özellikler/);
  assert.match(launcher, /Planned features include/);
  assert.doesNotMatch(launcher, /Windows başlatıcısının kaynak kodu ve güncelleme çekirdeği hazırlandı/);
  assert.doesNotMatch(account, /Have I Been Pwned/);
});

test("public pages have page-specific localized metadata", async () => {
  const studio = await read("site/studio/index.html");
  const devlog = await read("site/devlog/index.html");
  const world = await read("site/games/kokvara-oath/world/index.html");
  const characters = await read("site/games/kokvara-oath/characters/index.html");
  const mythology = await read("site/games/kokvara-oath/mythology/index.html");
  const download = await read("site/games/kokvara-oath/download/index.html");
  assert.match(studio, /data-tr="Stüdyo \| Ochre Foundry"/);
  assert.match(devlog, /data-tr="Geliştirme Günlüğü \| Ochre Foundry"/);
  assert.match(world, /data-tr="Kokvara Oath Dünyası \| Ochre Foundry"/);
  assert.match(characters, /data-tr="Kokvara Oath Karakterleri \| Ochre Foundry"/);
  assert.match(mythology, /data-tr="Kokvara Oath Mitolojisi \| Ochre Foundry"/);
  assert.match(download, /data-tr="Kokvara Oath İndirme ve Platformlar \| Ochre Foundry"/);
});

test("contact, founder and main game page expose localized metadata", async () => {
  const contact = await read("site/contact/index.html");
  const founder = await read("site/founder/index.html");
  const game = await read("site/games/kokvara-oath/index.html");
  assert.match(contact, /data-tr="İletişim \| Ochre Foundry" data-en="Contact \| Ochre Foundry"/);
  assert.match(contact, /data-content-tr="Ochre Foundry resmî iletişim kanalları\."/);
  assert.match(founder, /data-tr="Ufuk Yusuf Bükük — Kurucu ve Oyun Yönetmeni \| Ochre Foundry"/);
  assert.match(founder, /data-content-en="Ufuk Yusuf Bükük is the founder of Ochre Foundry/);
  assert.match(game, /data-tr="KOKVARA OATH — Bozkırın Yeminleri \| Ochre Foundry"/);
  assert.match(game, /data-content-en="KOKVARA OATH is a single-player/);
  assert.match(game, /"url":"https:\/\/ochre-foundry\.pages\.dev\/games\/kokvara-oath\//);
});