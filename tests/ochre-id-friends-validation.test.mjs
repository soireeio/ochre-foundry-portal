import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { validateFriendId } from "../site/assets/ochre-id-friends-validation.mjs";

test("empty Ochre ID is rejected before the request", () => assert.deepEqual(validateFriendId("   ", "OCH-ABCDEF1234"), { ok: false, reason: "empty" }));
test("malformed Ochre ID is rejected", () => assert.deepEqual(validateFriendId("OCHRE-123-XYZ", "OCH-ABCDEF1234"), { ok: false, reason: "format" }));
test("the current player cannot add their own ID", () => assert.deepEqual(validateFriendId("och-abcdef1234", "OCH-ABCDEF1234"), { ok: false, reason: "self" }));
test("the requested OCHRE-XXXX-XXXX format is normalized", () => assert.deepEqual(validateFriendId(" ochre-ab12-cd34 ", "OCH-ABCDEF1234"), { ok: true, value: "OCHRE-AB12-CD34" }));
test("legacy profile IDs remain valid for existing accounts", () => assert.deepEqual(validateFriendId("och-abcdef1234", "OCH-0000000000"), { ok: true, value: "OCH-ABCDEF1234" }));

test("the Friends form calls the server-side RPC and exposes the requested feedback", async () => {
  const source = await readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(source, /client\.rpc\("ochre_send_friend_request"/);
  assert.match(source, /Önce bir Ochre ID yaz\./);
  assert.match(source, /ID formatı yanlış\./);
  assert.match(source, /Kendine arkadaşlık isteği gönderemezsin\./);
});

test("the Friends database function validates the authenticated caller and is invoker-scoped", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20270101211500_ochre_friend_request_validation.sql", import.meta.url), "utf8");
  assert.match(sql, /security invoker/i);
  assert.match(sql, /auth\.uid\(\)/);
  assert.match(sql, /v_addressee_id = v_requester_id/);
  assert.match(sql, /public\.ochre_profiles/);
  assert.match(sql, /grant execute .* to authenticated/is);
  assert.match(sql, /revoke all .* from public, anon/is);
});

test("the RPC inserts only columns granted to authenticated and relies on the pending default", async () => {
  const sql = await readFile(new URL("../supabase/migrations/20270101212500_fix_ochre_friend_request_insert_privilege.sql", import.meta.url), "utf8");
  assert.match(sql, /insert into public\.ochre_friends \(requester_id, addressee_id\)/i);
  assert.doesNotMatch(sql, /insert into public\.ochre_friends \([^)]*status/i);
});

test("Friends layout pins exact requested dimensions and fits all four segments", async () => {
  const css = await readFile(new URL("../site/assets/ochre-id-friends.css", import.meta.url), "utf8");
  assert.match(css, /font-size:\s*24px\s*!important/);
  assert.match(css, /font-size:\s*13px\s*!important/);
  assert.match(css, /height:\s*34px\s*!important/);
  assert.match(css, /grid-template-columns:\s*repeat\(4,minmax\(0,1fr\)\)/);
  assert.match(css, /padding:\s*0 20px 24px!important/);
  assert.match(css, /width:\s*40px!important/);
  assert.match(css, /height:\s*40px!important/);
});
