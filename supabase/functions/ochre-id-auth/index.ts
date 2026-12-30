import { createClient } from "npm:@supabase/supabase-js@2.121.0";
import { isPwnedPassword } from "./password-check.mjs";
const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SUPABASE_ANON_KEY = Deno.env.get("SUPABASE_ANON_KEY") ?? Deno.env.get("SUPABASE_PUBLISHABLE_KEY") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const INTERNAL_DOMAIN = "identity.ochre.invalid";
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const allowedOrigin = (origin) =>
  origin === "https://ochre-foundry.pages.dev" ||
  origin === "http://localhost:8788" ||
  /^https:\/\/[a-z0-9-]+\.ochre-foundry\.pages\.dev$/.test(origin);
const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
});
const publicClient = () => createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
});
function corsHeaders(origin) {
  return { "Access-Control-Allow-Origin": origin || "*", "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Max-Age": "86400", "Vary": "Origin" };
}
function json(body, status, origin) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store, max-age=0", "Pragma": "no-cache" } });
}
function normalizeUsername(value) {
  const username = String(value ?? "").trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(username)) return null;
  if (["admin","administrator","support","ochre","ochrefoundry","system","root","moderator"].includes(username)) return null;
  return username;
}
function validPassword(value) {
  if (typeof value !== "string") return false;
  const characters = Array.from(value).length;
  const size = new TextEncoder().encode(value).length;
  return characters >= 8 && size <= 72;
}
function validNewPassword(value) {
  if (!validPassword(value)) return false;
  const characters = Array.from(value).length;
  return characters >= 12
    && /\p{Ll}/u.test(value)
    && /\p{Lu}/u.test(value)
    && /\p{N}/u.test(value)
    && /[^\p{L}\p{N}\s]/u.test(value);
}
function loginEmail(username) { return username + "@" + INTERNAL_DOMAIN; }
async function sha256(value) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
function normalizeCode(value) { return String(value ?? "").toUpperCase().replace(/[\s-]/g, ""); }
function validRecoveryCode(value) { return /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(value); }
function makeRecoveryCode() {
  const bytes = crypto.getRandomValues(new Uint8Array(20));
  const raw = Array.from(bytes, (byte) => CODE_ALPHABET[byte & 31]).join("");
  return raw.match(/.{1,4}/g)?.join("-") ?? raw;
}
async function consumeRateLimit(req, action, identity, max, windowSeconds) {
  // Supabase-hosted Edge Functions sit behind Cloudflare. Never trust the
  // leftmost X-Forwarded-For entry: callers can prepend arbitrary values.
  // Fail closed when the trusted ingress IP header is unavailable.
  const ip = req.headers.get("cf-connecting-ip")?.trim();
  if (!ip || ip.length > 64) throw new Error("trusted_client_ip_unavailable");
  const fingerprint = await sha256(ip + "|" + action + "|" + identity);
  const { data, error } = await admin.rpc("consume_ochre_auth_rate_limit", { p_fingerprint: fingerprint, p_action: action, p_max_attempts: max, p_window_seconds: windowSeconds });
  if (error) throw new Error("rate_limit_store_unavailable");
  return data === true;
}
function decodeAccessTokenClaims(token) {
  const payload = token.split(".")[1];
  if (!payload) return null;
  const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}
async function currentUserFromRequest(req) {
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return null;
  const token = authorization.slice(7);
  const userClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { global: { headers: { Authorization: authorization } }, auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false } });
  // getUser verifies this exact bearer token with Auth before its signed AAL claim is trusted.
  const { data, error } = await userClient.auth.getUser(token);
  if (error || !data.user) return null;
  try {
    const claims = decodeAccessTokenClaims(token);
    if (claims?.sub !== data.user.id) return null;
    return { user: data.user, aal: claims.aal === "aal2" ? "aal2" : "aal1", sessionId: typeof claims.session_id === "string" ? claims.session_id : null };
  } catch {
    return null;
  }
}
async function requireMfaAssurance(auth) {
  const { data, error } = await admin.auth.admin.mfa.listFactors({ userId: auth.user.id });
  if (error || !Array.isArray(data?.factors)) throw new Error("mfa_status_unavailable");
  const hasVerifiedFactor = data.factors.some((factor) => factor.status === "verified");
  return !hasVerifiedFactor || auth.aal === "aal2";
}
async function recordSecurityEvent(userId, eventType, summary) {
  const { error } = await admin.from("ochre_security_events").insert({ user_id: userId, event_type: eventType, summary });
  if (error) console.error("security_event_write_failed", eventType);
}
async function issueSession(email, password) {
  const client = publicClient();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.session) return null;
  return { access_token: data.session.access_token, refresh_token: data.session.refresh_token };
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (origin && !allowedOrigin(origin)) return new Response("Forbidden", { status: 403 });
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(origin) });
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405, origin);
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY || !SUPABASE_SERVICE_ROLE_KEY) return json({ error: "service_unavailable" }, 503, origin);
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 12000) return json({ error: "invalid_request" }, 413, origin);
    body = JSON.parse(raw);
  } catch { return json({ error: "invalid_request" }, 400, origin); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "invalid_request" }, 400, origin);
  const action = String(body.action ?? "");
  const username = normalizeUsername(body.username);
  if (!username && !["generate_recovery_codes","change_password","list_sessions","revoke_session","record_mfa_event","delete_account"].includes(action)) return json({ error: "invalid_input" }, 400, origin);

  try {
    if (action === "register") {
      if (!validNewPassword(body.password)) return json({ error: "password_policy" }, 400, origin);
      const displayName = String(body.display_name ?? username).trim() || username;
      if (displayName.length < 2 || displayName.length > 24) return json({ error: "invalid_input" }, 400, origin);
      if (!await consumeRateLimit(req, "register", "all", 5, 86400)) return json({ error: "rate_limited" }, 429, origin);
      if (await isPwnedPassword(body.password)) return json({ error: "password_compromised" }, 400, origin);
      const email = loginEmail(username);
      const { data: created, error: createError } = await admin.auth.admin.createUser({ email, password: body.password, email_confirm: true, user_metadata: { username }, app_metadata: { auth_mode: "ochre_username_password", email_is_synthetic: true } });
      if (createError || !created.user) return json({ error: "username_unavailable" }, 409, origin);
      const { error: handleError } = await admin.from("ochre_auth_handles").insert({ user_id: created.user.id, username, login_email: email });
      if (handleError) { await admin.auth.admin.deleteUser(created.user.id); return json({ error: "username_unavailable" }, 409, origin); }
      const { error: profileError } = await admin.from("ochre_profiles").insert({ user_id: created.user.id, display_name: displayName, username });
      if (profileError) { await admin.auth.admin.deleteUser(created.user.id); return json({ error: "account_setup_failed" }, 503, origin); }
      await recordSecurityEvent(created.user.id, "account_created", "Ochre ID hesabı oluşturuldu.");
      const session = await issueSession(email, String(body.password));
      if (!session) return json({ ok: true, account_created: true, session: null }, 201, origin);
      return json({ ok: true, session }, 201, origin);
    }
    if (action === "login") {
      if (!validPassword(body.password)) return json({ error: "invalid_credentials" }, 401, origin);
      if (!await consumeRateLimit(req, "login", username, 12, 900)) return json({ error: "rate_limited" }, 429, origin);
      const { data: handle, error: handleError } = await admin.from("ochre_auth_handles").select("user_id,login_email").eq("username", username).maybeSingle();
      if (handleError || !handle) return json({ error: "invalid_credentials" }, 401, origin);
      const session = await issueSession(handle.login_email, String(body.password));
      if (!session) return json({ error: "invalid_credentials" }, 401, origin);
      if (handle.user_id) await recordSecurityEvent(handle.user_id, "login_succeeded", "Yeni giriş yapıldı.");
      return json({ ok: true, session }, 200, origin);
    }
    if (action === "claim") {
      if (!validNewPassword(body.password)) return json({ error: "password_policy" }, 400, origin);
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      const user = auth.user;
      if (!await consumeRateLimit(req, "claim", username, 5, 3600)) return json({ error: "rate_limited" }, 429, origin);
      if (await isPwnedPassword(body.password)) return json({ error: "password_compromised" }, 400, origin);
      const { data: existingUserHandle } = await admin.from("ochre_auth_handles").select("user_id").eq("user_id", user.id).maybeSingle();
      if (existingUserHandle) return json({ error: "account_already_linked" }, 409, origin);
      const { data: existingName } = await admin.from("ochre_auth_handles").select("user_id").eq("username", username).maybeSingle();
      if (existingName) return json({ error: "username_unavailable" }, 409, origin);
      const { data: adminUser, error: adminUserError } = await admin.auth.admin.getUserById(user.id);
      if (adminUserError || !adminUser.user) return json({ error: "service_unavailable" }, 503, origin);
      const email = adminUser.user.email || loginEmail(username);
      const { error: insertError } = await admin.from("ochre_auth_handles").insert({ user_id: user.id, username, login_email: email });
      if (insertError) return json({ error: "username_unavailable" }, 409, origin);
      const attributes = {
        password: body.password,
        user_metadata: { ...(adminUser.user.user_metadata ?? {}), username },
        app_metadata: { ...(adminUser.user.app_metadata ?? {}), auth_mode: "ochre_username_password", email_is_synthetic: !adminUser.user.email },
      };
      if (!adminUser.user.email) { attributes.email = email; attributes.email_confirm = true; }
      const { error: updateError } = await admin.auth.admin.updateUserById(user.id, attributes);
      if (updateError) { await admin.from("ochre_auth_handles").delete().eq("user_id", user.id); return json({ error: "account_upgrade_failed" }, 503, origin); }
      const { error: profileHandleError } = await admin.from("ochre_profiles").update({ username }).eq("user_id", user.id);
      if (profileHandleError) return json({ error: "account_upgrade_failed" }, 503, origin);
      return json({ ok: true, username }, 200, origin);
    }
    if (action === "recover") {
      if (!validNewPassword(body.new_password)) return json({ error: "password_policy" }, 400, origin);
      const code = normalizeCode(body.recovery_code);
      if (!validRecoveryCode(code)) return json({ error: "recovery_invalid" }, 400, origin);
      if (!await consumeRateLimit(req, "recover", username, 5, 900)) return json({ error: "rate_limited" }, 429, origin);
      // Check before consuming the one-time recovery code so a compromised password does not burn it.
      if (await isPwnedPassword(body.new_password)) return json({ error: "password_compromised" }, 400, origin);
      const codeHash = await sha256(code);
      const { data: userId, error: consumeError } = await admin.rpc("consume_ochre_recovery_code", { p_username: username, p_code_hash: codeHash });
      if (consumeError || !userId) return json({ error: "recovery_invalid" }, 400, origin);
      const { data: handle, error: handleError } = await admin.from("ochre_auth_handles").select("login_email").eq("user_id", userId).single();
      if (handleError || !handle) return json({ error: "recovery_invalid" }, 400, origin);
      const { error: passwordError } = await admin.auth.admin.updateUserById(userId, { password: body.new_password });
      if (passwordError) return json({ error: "password_update_failed" }, 503, origin);
      await recordSecurityEvent(userId, "password_changed", "Kurtarma koduyla parola sıfırlandı.");
      const session = await issueSession(handle.login_email, String(body.new_password));
      return json({ ok: true, password_reset: true, session }, 200, origin);
    }
    if (action === "change_password") {
      if (!validNewPassword(body.new_password)) return json({ error: "password_policy" }, 400, origin);
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      const user = auth.user;
      if (!await consumeRateLimit(req, "change_password", user.id, 5, 3600)) return json({ error: "rate_limited" }, 429, origin);
      if (await isPwnedPassword(body.new_password)) return json({ error: "password_compromised" }, 400, origin);
      const { error: passwordError } = await admin.auth.admin.updateUserById(user.id, { password: body.new_password });
      if (passwordError) return json({ error: "password_update_failed" }, 503, origin);
      await recordSecurityEvent(user.id, "password_changed", "Hesap parolası değiştirildi.");
      return json({ ok: true }, 200, origin);
    }
    if (action === "generate_recovery_codes") {
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      const user = auth.user;
      if (!await consumeRateLimit(req, "recovery_codes", user.id, 3, 3600)) return json({ error: "rate_limited" }, 429, origin);
      const { data: handle, error: handleError } = await admin.from("ochre_auth_handles").select("user_id").eq("user_id", user.id).maybeSingle();
      if (handleError || !handle) return json({ error: "account_handle_required" }, 409, origin);
      const batchId = crypto.randomUUID(), codes = Array.from({ length: 10 }, makeRecoveryCode);
      const rows = await Promise.all(codes.map(async (code) => ({ user_id: user.id, batch_id: batchId, code_hash: await sha256(normalizeCode(code)) })));
      const { error: insertError } = await admin.from("ochre_recovery_codes").insert(rows);
      if (insertError) return json({ error: "recovery_setup_failed" }, 503, origin);
      const { error: cleanupError } = await admin.from("ochre_recovery_codes").delete().eq("user_id", user.id).is("used_at", null).neq("batch_id", batchId);
      if (cleanupError) {
        await admin.from("ochre_recovery_codes").delete().eq("user_id", user.id).eq("batch_id", batchId);
        return json({ error: "recovery_setup_failed" }, 503, origin);
      }
      await recordSecurityEvent(user.id, "recovery_codes_generated", "Kurtarma kodları yenilendi.");
      return json({ ok: true, codes }, 200, origin);
    }
    if (action === "delete_account") {
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      if (!await consumeRateLimit(req, "change_password", auth.user.id, 5, 3600)) return json({ error: "rate_limited" }, 429, origin);
      const { data: factors, error: factorError } = await admin.auth.admin.mfa.listFactors({ userId: auth.user.id });
      if (factorError || !Array.isArray(factors?.factors)) return json({ error: "mfa_status_unavailable" }, 503, origin);
      const hasVerifiedFactor = factors.factors.some(factor => factor.status === "verified");
      const { data: handle, error: handleError } = await admin.from("ochre_auth_handles").select("login_email").eq("user_id", auth.user.id).maybeSingle();
      if (handleError) return json({ error: "service_unavailable" }, 503, origin);
      if (handle) {
        if (!validPassword(body.password)) return json({ error: "reauthentication_required" }, 403, origin);
        const verification = await publicClient().auth.signInWithPassword({ email: handle.login_email, password: String(body.password) });
        if (verification.error || verification.data.user?.id !== auth.user.id) return json({ error: "reauthentication_failed" }, 403, origin);
      } else if (!hasVerifiedFactor || auth.aal !== "aal2") {
        return json({ error: "reauthentication_required" }, 403, origin);
      }
      const { error: deleteError } = await admin.auth.admin.deleteUser(auth.user.id);
      if (deleteError) return json({ error: "account_delete_failed" }, 503, origin);
      return json({ ok: true, account_deleted: true }, 200, origin);
    }
    if (action === "record_mfa_event") {
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      const eventType = body.event_type === "mfa_enabled" ? "mfa_enabled" : body.event_type === "mfa_disabled" ? "mfa_disabled" : null;
      if (!eventType) return json({ error: "invalid_input" }, 400, origin);
      const { data, error } = await admin.auth.admin.mfa.listFactors({ userId: auth.user.id });
      if (error || !Array.isArray(data?.factors)) return json({ error: "mfa_status_unavailable" }, 503, origin);
      const verified = data.factors.some(factor => factor.status === "verified");
      if ((eventType === "mfa_enabled") !== verified) return json({ error: "mfa_state_mismatch" }, 409, origin);
      await recordSecurityEvent(auth.user.id, eventType, eventType === "mfa_enabled" ? "İki adımlı doğrulama etkinleştirildi." : "İki adımlı doğrulama kapatıldı.");
      return json({ ok: true }, 200, origin);
    }
    if (action === "list_sessions") {
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      const { data, error } = await admin.rpc("ochre_list_auth_sessions", { p_user_id: auth.user.id });
      if (error || !Array.isArray(data)) return json({ error: "sessions_unavailable" }, 503, origin);
      return json({ ok: true, sessions: data.map((session) => ({
        id: session.id, created_at: session.created_at, updated_at: session.updated_at,
        not_after: session.not_after, aal: session.aal,
        user_agent: String(session.user_agent || "").slice(0, 320), current: session.id === auth.sessionId
      })) }, 200, origin);
    }
    if (action === "revoke_session") {
      const auth = await currentUserFromRequest(req);
      if (!auth) return json({ error: "session_required" }, 401, origin);
      if (!await requireMfaAssurance(auth)) return json({ error: "mfa_required" }, 403, origin);
      const sessionId = String(body.session_id || "");
      if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(sessionId)) return json({ error: "invalid_input" }, 400, origin);
      if (!auth.sessionId || sessionId === auth.sessionId) return json({ error: "cannot_revoke_current_session" }, 400, origin);
      if (!await consumeRateLimit(req, "change_password", auth.user.id, 5, 3600)) return json({ error: "rate_limited" }, 429, origin);
      const { data: revoked, error } = await admin.rpc("ochre_revoke_auth_session", {
        p_user_id: auth.user.id, p_session_id: sessionId, p_current_session_id: auth.sessionId
      });
      if (error) return json({ error: "session_revoke_failed" }, 503, origin);
      if (!revoked) return json({ error: "session_not_found" }, 404, origin);
      await recordSecurityEvent(auth.user.id, "session_revoked", "Başka bir cihazın oturumu kapatıldı.");
      return json({ ok: true }, 200, origin);
    }
    return json({ error: "unknown_action" }, 400, origin);
  } catch (error) {
    if (error instanceof Error && error.message === "password_check_unavailable") {
      return json({ error: "password_check_unavailable" }, 503, origin);
    }
    if (error instanceof Error && error.message === "mfa_status_unavailable") {
      return json({ error: "mfa_status_unavailable" }, 503, origin);
    }
    return json({ error: "service_unavailable" }, 503, origin);
  }
});
