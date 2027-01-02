export function createSingleFlightLoader(load) {
  const pending = new Map();
  return function loadOnce(user, ...args) {
    const userId = user?.id;
    if (!userId) return Promise.resolve(null);
    const existing = pending.get(userId);
    if (existing) return existing;

    const request = Promise.resolve()
      .then(() => load(user, ...args))
      .finally(() => {
        if (pending.get(userId) === request) pending.delete(userId);
      });
    pending.set(userId, request);
    return request;
  };
}

export async function settleAccountQueries(queries, fallbacks = {}) {
  const entries = Object.entries(queries);
  const settled = await Promise.all(entries.map(async ([key, query]) => {
    try {
      const result = await query;
      if (result?.error) {
        return [key, { ...result, data: fallbacks[key] ?? null }];
      }
      if (!result || typeof result !== "object" || !("data" in result)) {
        return [key, { data: fallbacks[key] ?? null, error: new Error(`Invalid ${key} response`) }];
      }
      return [key, result];
    } catch (error) {
      return [key, { data: fallbacks[key] ?? null, error }];
    }
  }));
  return Object.fromEntries(settled);
}

export function withTimeout(value, timeoutMs, label = "request_timeout") {
  let timer;
  return Promise.race([
    Promise.resolve(value),
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(label)), timeoutMs);
    })
  ]).finally(() => clearTimeout(timer));
}
