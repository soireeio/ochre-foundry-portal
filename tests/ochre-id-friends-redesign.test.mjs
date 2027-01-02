import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("Friends tab renders its own heading, one-line subtitle and four compact segments", async () => {
  const html = await read("../site/account/index.html");
  const js = await read("../site/assets/ochre-id.js");
  const css = await read("../site/assets/ochre-id-friends.css");
  assert.match(html, /id="friends-section"/);
  assert.match(html, /ochre-id-friends\.css\?v=20270102-chat-composer-1/);
  assert.match(html, /ochre-id\.js\?v=20270102-chat-composer-1/);
  for (const label of ["Tümü", "Mesajlar", "İstekler", "Davet Et"]) assert.ok(html.includes(label), "Missing segment: " + label);
  assert.match(html, /data-friends-segment="all"/);
  assert.match(html, /id="friends-messages-title"/);
  assert.match(html, /id="friends-requests-title"/);
  assert.match(html, /id="friends-accepted-title"/);
  assert.match(html, /id="friends-message-sheet"/);
  assert.match(html, /friends-stat-strip/);
  const redesign = await read("../site/assets/ochre-id-redesign.js");
  assert.match(redesign, /\["friends","Arkadaşlar","friends-panel"/);
  assert.match(redesign, /id-friends-count/);
  assert.ok(redesign.includes("document.body.append(friendsMessageSheet)"));
  assert.match(js, /const accepted = rows.filter/);
  assert.match(js, /friends-message-sheet/);
  assert.doesNotMatch(html, /class="id-panel-heading"/, "The dynamic Friends panel must remain the only heading.");
  assert.match(css, /font-size:24px!important/);
  assert.match(css, /font-size:13px!important/);
  assert.match(css, /height:34px!important/);
  assert.match(css, /max-height:60px/);
  assert.match(css, /friends-chat-topbar/);
  assert.match(css, /friends-chat-body/);
  assert.match(css, /grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /#friends-panel/);
  assert.match(css, /#friends-panel>\.id-panel-heading/);
  assert.match(css, /#friends-section/);
  assert.match(js, /const accepted = rows.filter/);
});

test("Friends empty state has 13px copy and a 40px circular icon", async () => {
  const css = await read("../site/assets/ochre-id-friends.css");
  assert.match(css, /id-friends-empty-copy p\{[^}]*font-size:13px!important/);
  assert.match(css, /id-friends-empty-mark\{[^}]*width:40px!important/);
  assert.match(css, /id-friends-empty-mark\{[^}]*height:40px!important/);
  assert.match(css, /border-radius:50%/);
});

test("Add-friend flow validates locally and delegates final checks to authenticated database RPC", async () => {
  const html = await read("../site/account/index.html");
  const js = await read("../site/assets/ochre-id.js");
  const helper = await read("../site/assets/ochre-id-friends-validation.mjs");
  const sql = await read("../supabase/migrations/20270101201421_ochre_friend_request_validation.sql");
  assert.match(html, /placeholder="OCHRE-XXXX-XXXX"/);
  assert.match(html, /Arkadaş Ekle/);
  assert.match(html, /ID'yi Profil sekmesinde bulabilirsin\./);
  assert.match(js, /client\.rpc\("ochre_send_friend_request"/);
  assert.match(js, /Önce bir Ochre ID yaz\./);
  assert.match(js, /ID formatı yanlış\./);
  assert.match(js, /Kendine arkadaşlık isteği gönderemezsin\./);
  assert.match(helper, /OCHRE-\[A-Z0-9\]\{4\}-\[A-Z0-9\]\{4\}/);
  assert.match(sql, /security invoker/i);
  assert.match(sql, /auth\.uid\(\)/);
  assert.match(sql, /v_addressee_id = v_requester_id/);
  assert.match(sql, /grant execute .* to authenticated/is);
  assert.match(sql, /revoke all .* from public, anon/is);
});

test("invite control copies an account URL that pre-fills the recipient ID field", async () => {
  const html = await read("../site/account/index.html");
  const js = await read("../site/assets/ochre-id.js");
  assert.match(html, /Davet bağlantını paylaş/);
  assert.match(html, /Bağlantıyı Kopyala/);
  assert.match(js, /new URL\("\/account\/", window\.location\.origin\)/);
  assert.match(js, /new URLSearchParams\(window\.location\.search\)\.get\("friend"\)/);
  assert.match(js, /navigator\.clipboard\.writeText\(inviteUrl\.toString\(\)\)/);
});


test("Friends invite cluster stays in its own column and the chat preview is centered like a modern DM", async () => {
  const html = await read("../site/account/index.html");
  const css = await read("../site/assets/ochre-id-friends.css");
  assert.match(html, /friends-loading-indicator/);
  assert.match(html, /Arkadaş listen hazırlanıyor/);
  assert.match(css, /friends-invite-avatars\{[^}]*position:relative/s);
  assert.match(css, /friends-invite-avatars span:nth-child\(2\)\{[^}]*left:13px/s);
  assert.match(css, /friends-invite-avatars span:nth-child\(3\)\{[^}]*left:26px/s);
  assert.match(css, /friends-invite-avatars i\{[^}]*left:39px/s);
  assert.match(css, /friends-message-sheet\\{[^}]*position:fixed[^}]*inset:0[^}]*background:#101014/s);
  assert.match(css, /friends-chat-profile/);
  assert.match(css, /friends-chat-suggestions/);
});


test("Friends chat is a full-screen conversation with a disabled composer and no fake messages", async () => {
  const html = await read("../site/account/index.html");
  const css = await read("../site/assets/ochre-id-friends.css");
  const js = await read("../site/assets/ochre-id.js");
  const start = html.indexOf('<div class="friends-message-sheet"');
  const end = html.indexOf('<div class="passport-section" id="achievements-section">', start);
  const sheet = html.slice(start, end);
  assert.match(sheet, /friends-chat-topbar/);
  assert.match(sheet, /friends-chat-profile/);
  assert.match(sheet, /OCHRE-XXXX-XXXX/);
  assert.match(sheet, /Ochre ID ile eklendi/);
  assert.match(sheet, /Bu, aranızdaki sohbetin başlangıcı\./);
  assert.match(sheet, />Bugün</);
  for (const suggestion of ["Selam!", "Oyuna girelim mi?", "Profiline baktım"]) assert.ok(sheet.includes(suggestion));
  assert.match(sheet, /durum paylaşılmıyor/);
  assert.match(sheet, /friends-chat-composer/);
  assert.match(sheet, /Mesaj yaz\.\.\./);
  assert.match(sheet, /Mesajlaşma yakında aktif olacak\./);
  assert.match(sheet, /data-toggle-chat-attachments/);
  for (const label of ["Fotoğraf", "GIF", "Dosya", "Oyun Daveti"]) assert.ok(sheet.includes(label));
  assert.match(sheet, /friends-chat-attachments/);
  assert.match(sheet, /aria-label="Mesaj yaz" disabled/);
  assert.match(html, /class="friends-chat-preview"[^>]*data-open-message-sheet>Sohbet ekranı önizlemesi/);
  assert.match(css, /\.friends-message-sheet\{[^}]*position:fixed[^}]*inset:0[^}]*background:#101014/s);
  assert.match(css, /\\.friends-message-sheet\\{[^}]*z-index:2147483000/s);
  assert.match(css, /friends-chat-topbar/);
  assert.match(css, /friends-chat-profile/);
  assert.match(css, /friends-chat-suggestions/);
  assert.match(css, /body\.friends-sheet-open[^{]*\{[^}]*overflow:hidden/s);
  assert.match(js, /friends-sheet-open/);
});


test("Friends chat composer stays fixed, disabled, and toggles its four-item attachment tray", async () => {
  const html = await read("../site/account/index.html");
  const css = await read("../site/assets/ochre-id-friends.css");
  const js = await read("../site/assets/ochre-id.js");
  assert.match(html, /placeholder="Mesaj yaz\.\.\."/);
  assert.match(html, /Mesajlaşma yakında aktif olacak\./);
  for (const label of ["Fotoğraf", "GIF", "Dosya", "Oyun Daveti"]) assert.ok(html.includes(label));
  assert.match(css, /friends-chat-composer/);
  assert.match(css, /friends-chat-send\{width:40px!important;height:40px!important;opacity:1!important\}/);
  assert.match(css, /friends-chat-soon[^{]*\{[^}]*text-align:center!important/s);
  assert.match(html, /aria-label="Kamera"><svg[^>]*><path d="M4 8\.5h3l1\.5-2/);
  assert.match(css, /friends-chat-attachments/);
  assert.match(css, /padding:40px 16px 14px/);
  assert.match(js, /data-toggle-chat-attachments/);
  assert.match(js, /aria-expanded/);
  assert.match(js, /friendsChatOpener/);
  assert.match(js, /focus\(\{ preventScroll: true \}\)/);
});
