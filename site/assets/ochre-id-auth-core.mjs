export function normalizeUsername(value) {
  const username = String(value ?? "").trim().toLowerCase();
  const reserved = new Set(["admin", "administrator", "support", "ochre", "ochrefoundry", "system", "root", "moderator"]);
  return /^[a-z0-9_]{3,20}$/.test(username) && !reserved.has(username) ? username : null;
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
export function validateNewPassword(value) {
  const password = String(value ?? "");
  return passwordPolicyError(password) === null
    && Array.from(password).length >= 12
    && /\p{Ll}/u.test(password)
    && /\p{Lu}/u.test(password)
    && /\p{N}/u.test(password)
    && /[^\p{L}\p{N}\s]/u.test(password);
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

export function getPasswordStrength(value) {
  const password = String(value ?? "");
  if (!password) return { score: 0, label: "weak" };
  const checks = [Array.from(password).length >= 12, /\p{Ll}/u.test(password), /\p{Lu}/u.test(password), /\p{N}/u.test(password), /[^\p{L}\p{N}\s]/u.test(password)];
  const score = Math.max(0, checks.filter(Boolean).length - 1);
  const label = score >= 4 ? "strong" : score === 3 ? "good" : score === 2 ? "fair" : "weak";
  return { score, label };
}
