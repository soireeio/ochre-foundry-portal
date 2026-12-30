import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("portal uses one visible primary navigation with valid section destinations", async () => {
  const [index, shell] = await Promise.all([
    read("site/index.html"),
    read("site/assets/shared-layout.js")
  ]);
  assert.match(index, /id="primary-tabs"[^>]*hidden/);
  assert.doesNotMatch(shell, /of-global-nav primary-nav/);
  for (const section of ["ana-sayfa", "on-izlemeler", "duyurular", "indir", "profil"]) {
    assert.match(shell, new RegExp("#" + section));
    assert.match(index, new RegExp('data-section-panel="' + section + '"'));
  }
  assert.match(shell, /of-settings-trigger/);
  assert.match(shell, /of-account-link/);
});

test("shared header collapses before desktop and tablet navigation can collide", async () => {
  const css = await read("site/assets/shared-layout.css");
  assert.match(css, /max-width:\s*1100px/);
  assert.match(css, /\.of-global-nav/);
  assert.match(css, /\.menu-toggle/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
});

test("language selection exists only in settings and supports the translated locales", async () => {
  const shell = await read("site/assets/shared-layout.js");
  assert.match(shell, /data-set-language="tr"/);
  assert.match(shell, /data-set-language="en"/);
  assert.match(shell, /of-settings-panel/);
  assert.match(shell, /ochre-language-change/);
  assert.doesNotMatch(shell, /class="lang"[^>]*>EN</);
});

test("portal contains no anonymous team skeletons or empty future-project cards", async () => {
  const [index, app] = await Promise.all([
    read("site/index.html"),
    read("site/assets/ochre-app.js")
  ]);
  assert.doesNotMatch(index, /team-member-name|team-member-role|&nbsp;/);
  assert.doesNotMatch(app, /YENİ DÜNYA|COMING SOON|preview-coming-icon/);
});

test("unavailable game actions are hidden instead of rendered as dead links", async () => {
  const app = await read("site/assets/ochre-app.js");
  assert.match(app, /data-sheet-action/);
  assert.match(app, /link\.hidden\s*=\s*!ready/);
  assert.match(app, /aria-disabled/);
});

test("Kokvara Oath has a real canonical route and is not redirected to the homepage", async () => {
  const [redirects, sitemap, gamePage] = await Promise.all([
    read("site/_redirects"),
    read("site/sitemap.xml"),
    read("site/games/kokvara-oath/index.html")
  ]);
  assert.doesNotMatch(redirects, /^\/games\/kokvara-oath\/?\s/m);
  assert.match(sitemap, /https:\/\/ochre-foundry\.pages\.dev\/games\/kokvara-oath\//);
  assert.match(gamePage, /KOKVARA OATH/);
});

test("Ochre ID account page uses username authentication rather than email-only signup", async () => {
  const [page, auth] = await Promise.all([
    read("site/account/index.html"),
    read("site/assets/ochre-id.js")
  ]);
  assert.match(page, /id="auth-username"/);
  assert.match(page, /data-auth-mode="register"/);
  assert.match(page, /data-auth-mode="recover"/);
  assert.doesNotMatch(page, /id="email"|for="email"/);
  assert.match(auth, /invokeAuth\("register"/);
  assert.match(auth, /invokeAuth\("login"/);
  assert.match(auth, /invokeAuth\("recover"/);
  assert.match(auth, /invokeAuth\("change_password"/);
});
