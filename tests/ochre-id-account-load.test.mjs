import test from "node:test";
import assert from "node:assert/strict";
import { createSingleFlightLoader, settleAccountQueries, withTimeout } from "../site/assets/ochre-id-account-load.mjs";

test("concurrent auth events for the same user share one passport load", async () => {
  let calls = 0;
  let release;
  const loader = createSingleFlightLoader(async () => {
    calls += 1;
    await new Promise(resolve => { release = resolve; });
    return "loaded";
  });
  const first = loader({ id: "user-1" });
  const second = loader({ id: "user-1" });
  await Promise.resolve();
  assert.equal(calls, 1);
  release();
  assert.deepEqual(await Promise.all([first, second]), ["loaded", "loaded"]);
});

test("failed optional account queries do not reject successful sections", async () => {
  const result = await settleAccountQueries({
    games: Promise.resolve({ data: [{ game_id: "kokvara" }], error: null }),
    saves: Promise.reject(new Error("network timeout")),
    stats: Promise.resolve({ data: null, error: { message: "view unavailable" } })
  }, { games: [], saves: [], stats: null });
  assert.deepEqual(result.games.data, [{ game_id: "kokvara" }]);
  assert.deepEqual(result.saves.data, []);
  assert.match(result.saves.error.message, /network timeout/);
  assert.equal(result.stats.data, null);
  assert.match(result.stats.error.message, /view unavailable/);
});

test("a rejected passport load can be retried after the pending request clears", async () => {
  let calls = 0;
  const loader = createSingleFlightLoader(async () => {
    calls += 1;
    if (calls === 1) throw new Error("temporary");
    return "recovered";
  });
  await assert.rejects(loader({ id: "user-2" }), /temporary/);
  assert.equal(await loader({ id: "user-2" }), "recovered");
  assert.equal(calls, 2);
});

test("a stalled optional query times out and leaves its section recoverable", async () => {
  const result = await settleAccountQueries({ saves: new Promise(() => {}) }, { saves: [] }, 5);
  assert.deepEqual(result.saves.data, []);
  assert.match(result.saves.error.message, /timeout/i);
});

test("withTimeout rejects a stalled authentication request with a stable error code", async () => {
  await assert.rejects(withTimeout(new Promise(() => {}), 5, "identity_request_timeout"), /identity_request_timeout/);
});
