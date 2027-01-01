import test from "node:test";
import assert from "node:assert/strict";
import { loadFriendsData } from "../site/assets/ochre-id-friends-data.mjs";

function query(result) {
  const promise = Promise.resolve(result);
  promise.select = () => promise;
  promise.or = () => promise;
  promise.order = () => promise;
  promise.in = () => promise;
  return promise;
}

test("a failed friends query resolves to an empty list instead of leaving loading active", async () => {
  const client = { from: () => query({ data: null, error: new Error("RLS denied") }) };
  const result = await loadFriendsData(client, "user-1", 50);
  assert.deepEqual(result.rows, []);
  assert.deepEqual(result.profiles, []);
  assert.ok(result.error);
});

test("a friends request that never settles times out to the empty state", async () => {
  const client = { from: () => query(new Promise(() => {})) };
  const started = Date.now();
  const result = await loadFriendsData(client, "user-1", 15);
  assert.deepEqual(result.rows, []);
  assert.ok(Date.now() - started < 250);
  assert.ok(result.error);
});

test("an empty successful friends response stays a valid empty state", async () => {
  const client = { from: () => query({ data: [], error: null }) };
  const result = await loadFriendsData(client, "user-1", 50);
  assert.deepEqual(result.rows, []);
  assert.deepEqual(result.profiles, []);
  assert.equal(result.error, null);
});

test("a profile lookup failure keeps friend rows and uses fallback profile labels", async () => {
  const rows = [{ id: "f1", requester_id: "user-1", addressee_id: "user-2", status: "accepted" }];
  const client = { from: table => table === "ochre_friends"
    ? query({ data: rows, error: null })
    : query({ data: null, error: new Error("profile lookup failed") }) };
  const result = await loadFriendsData(client, "user-1", 50);
  assert.deepEqual(result.rows, rows);
  assert.deepEqual(result.profiles, []);
  assert.ok(result.error);
});


test("a stalled profile lookup preserves relation rows and still finishes", async () => {
  const rows = [{ id: "f2", requester_id: "user-1", addressee_id: "user-3", status: "accepted" }];
  const client = { from: table => table === "ochre_friends"
    ? query({ data: rows, error: null })
    : query(new Promise(() => {})) };
  const result = await loadFriendsData(client, "user-1", 15);
  assert.deepEqual(result.rows, rows);
  assert.deepEqual(result.profiles, []);
  assert.ok(result.error);
});

test("the friends request is independent from the account dashboard Promise.all", async () => {
  const source = await (await import("node:fs/promises")).readFile(new URL("../site/assets/ochre-id.js", import.meta.url), "utf8");
  assert.match(source, /void loadFriendsData\(client, user\.id, 8000\)/);
  assert.ok(source.includes("renderFriends([], [], user.id), 4000"), "The Friends UI must leave loading within four seconds.");
  assert.doesNotMatch(source, /const \[gamesResult, savesResult, entitlementsResult, friendsResult,/);
  assert.doesNotMatch(source, /renderFriends\(friends, friendProfiles, user\.id\)/);
});

test("Friends typography and pills have exact pixel sizes and defeat inherited font scaling", async () => {
  const css = await (await import("node:fs/promises")).readFile(new URL("../site/assets/ochre-id-friends.css", import.meta.url), "utf8");
  assert.match(css, /font-size:\s*24px\s*!important/);
  assert.match(css, /font-size:\s*13px\s*!important/);
  assert.match(css, /height:\s*34px\s*!important/);
  assert.match(css, /min-height:\s*34px\s*!important/);
  assert.match(css, /font-size:\s*13px\s*!important/);
});
