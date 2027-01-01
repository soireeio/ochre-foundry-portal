const FRIEND_ID_PATTERN = /^(?:OCHRE-[A-Z0-9]{4}-[A-Z0-9]{4}|OCH-[A-F0-9]{10})$/;

export function normalizeFriendId(value) {
  return String(value ?? "").trim().toUpperCase();
}

export function validateFriendId(value, currentPlayerId) {
  const normalized = normalizeFriendId(value);
  if (!normalized) return { ok: false, reason: "empty" };
  if (!FRIEND_ID_PATTERN.test(normalized)) return { ok: false, reason: "format" };
  if (normalized === normalizeFriendId(currentPlayerId)) return { ok: false, reason: "self" };
  return { ok: true, value: normalized };
}
