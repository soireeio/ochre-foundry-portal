export function normalizeUsername(value) {
  const username = String(value ?? "").trim().toLowerCase();
  return /^[a-z0-9_]{3,20}$/.test(username) ? username : null;
}
export function passwordPolicyError(value) {
  const password = String(value ?? "");
  if (Array.from(password).length < 8) return "too_short";
  if (new TextEncoder().encode(password).length > 72) return "too_long";
  return null;
}
export function validatePassword(value) {
  return passwordPolicyError(value) === null;
}
export function normalizeRecoveryCode(value) {
  return String(value ?? "").toUpperCase().replace(/[\s-]/g, "");
}
export function isRecoveryCode(value) {
  return /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(normalizeRecoveryCode(value));
}
export function formatRecoveryCode(value) {
  return normalizeRecoveryCode(value).match(/.{1,4}/g)?.join("-") ?? "";
}
