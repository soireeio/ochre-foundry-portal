export function normalizeUsername(value) {
  const username = String(value ?? "").trim().toLowerCase();
  return /^[a-z0-9_]{3,20}$/.test(username) ? username : null;
}
export function validatePassword(value) {
  const password = String(value ?? "");
  const byteLength = new TextEncoder().encode(password).length;
  return byteLength >= 12 && byteLength <= 72;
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
