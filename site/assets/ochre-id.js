import { normalizeUsername, validatePassword, normalizeRecoveryCode, isRecoveryCode, normalizeTotpCode, isTotpCode } from "./ochre-id-auth-core.mjs";

(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const SUPABASE_URL = "https://uwzkkwzchgqrbhpgaott.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Gwy2ro-7kdZH39egqA3EWg_oaW20wh8";
  const AUTH_FUNCTION_URL = SUPABASE_URL + "/functions/v1/ochre-id-auth";
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    const status = $("#auth-status");
    const submit = $("#auth-submit");
    if (status) status.textContent = "Giriş servisi yüklenemedi. Bağlantını kontrol edip sayfayı yenile.";
    if (submit) submit.disabled = true;
    return;
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  let locale = document.documentElement.lang === "en" ? "en" : "tr";
  let activeUserId = null;
  let currentUser = null;
  let authMode = "login";
  let recoveryCodes = [];
  let authGateSequence = 0;
  let pendingMfaFactors = [];
  let enrollmentFactorId = null;

  const copy = (tr, en) => locale === "en" ? en : tr;
  const setStatus = (selector, tr, en) => {
    const node = $(selector);
    if (node) node.textContent = copy(tr, en);
  };
  const formatDate = (value) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
      dateStyle: "medium", timeStyle: "short"
    }).format(date);
  };
  const formatDuration = (seconds) => {
    const totalMinutes = Math.max(0, Math.floor(Number(seconds || 0) / 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours ? copy(hours + " sa " + minutes + " dk", hours + "h " + minutes + "m") : copy(minutes + " dk", minutes + "m");
  };
  const initialsFor = (name) => name.trim().split(/\s+/).slice(0, 2)
    .map((part) => Array.from(part)[0] || "")
    .join("")
    .toLocaleUpperCase(locale === "tr" ? "tr-TR" : "en-US");

  function setLanguage(next) {
    locale = next === "en" ? "en" : "tr";
    document.documentElement.lang = locale;
    document.querySelectorAll("[data-tr][data-en]").forEach((node) => {
      node.innerHTML = node.dataset[locale];
    });
    $("#language-toggle").textContent = locale === "tr" ? "EN" : "TR";
    $("#language-toggle").setAttribute("aria-label", locale === "tr" ? "Switch language" : "Türkçe'ye geç");
    document.title = "Ochre ID — Ochre Passport | Ochre Foundry";
    setAuthMode(authMode);
  }

  function setAuthMode(mode) {
    authMode = ["login", "register", "recover", "legacy"].includes(mode) ? mode : "login";
    document.querySelectorAll("[data-auth-mode]").forEach((tab) => {
      const selected = tab.dataset.authMode === authMode;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    $("#auth-mfa-form").hidden = true;
    $("#auth-form").hidden = authMode === "recover" || authMode === "legacy";
    $("#recovery-form").hidden = authMode !== "recover";
    $("#legacy-form").hidden = authMode !== "legacy";
    $("#register-fields").hidden = authMode !== "register";
    const modes = {
      login: [copy("Ochre ID'ye giriş yap.", "Sign in to Ochre ID."), copy("Kullanıcı adın ve parolan Ochre hesabını açar. E-posta gerekmez.", "Your username and password open your Ochre account. No email required."), copy("Giriş yap", "Sign in")],
      register: [copy("Kendi Ochre ID'ni oluştur.", "Create your Ochre ID."), copy("Bir kullanıcı adı ve güçlü parola belirle. E-posta adresi veya telefon numarası istemiyoruz.", "Choose a username and strong password. No email address or phone number is required."), copy("Hesap oluştur", "Create account")],
      recover: [copy("Hesabına yeniden eriş.", "Recover your account."), copy("Daha önce kaydettiğin tek kullanımlık kurtarma kodlarından birini kullanarak parolanı yenile.", "Reset your password with one of the one-time recovery codes you saved earlier."), copy("Kurtarma koduyla devam et", "Continue with recovery code")],
      legacy: [copy("Mevcut hesabına bağlan.", "Access your existing account."), copy("Eski e-posta tabanlı hesabın için daha önce belirlediğin parolayı kullan. Bu işlem e-posta göndermez.", "Use the password you previously set for your legacy email-based account. This does not send an email."), copy("Eski hesapla giriş yap", "Sign in to legacy account")]
    };
    const selected = modes[authMode];
    $("#auth-title").textContent = selected[0];
    $("#auth-description").textContent = selected[1];
    $("#auth-submit").textContent = selected[2];
    $("#auth-password").autocomplete = authMode === "register" ? "new-password" : "current-password";
    $("#auth-status").textContent = "";
  }

  function authErrorText(error) {
    const code = String(error?.message || error || "service_unavailable");
    const messages = {
      invalid_credentials: copy("Kullanıcı adı veya parola hatalı.", "Username or password is incorrect."),
      username_unavailable: copy("Bu kullanıcı adı kullanılamıyor. Başka bir ad dene.", "That username is unavailable. Try another one."),
      password_policy: copy("Parola 12–72 UTF-8 bayt aralığında olmalı.", "Password must be 12–72 UTF-8 bytes."),
      invalid_input: copy("Bilgileri kontrol edip tekrar dene.", "Check the details and try again."),
      rate_limited: copy("Çok fazla deneme yapıldı. Bir süre bekleyip tekrar dene.", "Too many attempts. Wait a while and try again."),
      recovery_invalid: copy("Kullanıcı adı veya kurtarma kodu geçersiz ya da daha önce kullanılmış.", "The username or recovery code is invalid or has already been used."),
      account_already_linked: copy("Bu hesap zaten bir Ochre kullanıcı adına bağlı.", "This account already has an Ochre username."),
      account_handle_required: copy("Önce Ochre kullanıcı adını oluşturmalısın.", "Set up your Ochre username first."),
      session_required: copy("Oturum süresi dolmuş. Yeniden giriş yap.", "Your session expired. Sign in again."),
      service_unavailable: copy("Hesap servisi şu anda yanıt vermiyor. Biraz sonra tekrar dene.", "The account service is temporarily unavailable. Try again shortly."),
      account_setup_failed: copy("Hesap oluşturulamadı. Veriler korunarak işlem durduruldu.", "The account could not be created. The operation was stopped safely."),
      account_upgrade_failed: copy("Eski hesap yükseltilemedi. Mevcut oturumun korunuyor.", "The legacy account could not be upgraded. Your current session is preserved."),
      password_update_failed: copy("Parola yenilenemedi. Başka bir kurtarma koduyla tekrar deneyebilirsin.", "The password could not be updated. You can try another recovery code."),
      recovery_setup_failed: copy("Kurtarma kodları oluşturulamadı. Mevcut kodların korunmuş olabilir; tekrar denemeden önce durumu kontrol et.", "Recovery codes could not be generated. Your previous codes may still be valid; check before retrying.")
    };
    return messages[code] || copy("İşlem tamamlanamadı. Bilgileri kontrol edip tekrar dene.", "The operation could not be completed. Check your details and try again.");
  }

  async function invokeAuth(action, payload = {}, authenticated = false) {
    const headers = { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: "Bearer " + SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json" };
    if (authenticated) {
      const { data } = await client.auth.getSession();
      if (!data.session?.access_token) throw new Error("session_required");
      headers.Authorization = "Bearer " + data.session.access_token;
    }
    const response = await fetch(AUTH_FUNCTION_URL, { method: "POST", headers, cache: "no-store", body: JSON.stringify({ action, ...payload }) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "service_unavailable");
    return result;
  }

  async function applyAuthSession(result) {
    if (!result?.session?.access_token || !result?.session?.refresh_token) throw new Error("service_unavailable");
    const { data, error } = await client.auth.setSession({ access_token: result.session.access_token, refresh_token: result.session.refresh_token });
    if (error) throw error;
    if (data.session?.user) await routeAuthenticatedSession(data.session);
  }

  async function routeAuthenticatedSession(session) {
    const sequence = ++authGateSequence;
    if (!session?.user) { showSignedOut(); return; }
    try {
      const { data: assurance, error: assuranceError } = await client.auth.mfa.getAuthenticatorAssuranceLevel();
      if (assuranceError) throw assuranceError;
      if (sequence !== authGateSequence) return;
      if (assurance.nextLevel === "aal2" && assurance.currentLevel !== "aal2") {
        const { data: factors, error: factorsError } = await client.auth.mfa.listFactors();
        if (factorsError) throw factorsError;
        if (sequence !== authGateSequence) return;
        pendingMfaFactors = (factors.totp || []).filter((factor) => factor.status === "verified");
        $("#auth-panel").hidden = false;
        $("#passport-panel").hidden = true;
        $("#auth-form").hidden = true;
        $("#recovery-form").hidden = true;
        $("#legacy-form").hidden = true;
        $("#auth-mfa-form").hidden = false;
        $("#auth-mfa-retry").hidden = true;
        $("#auth-mfa-submit").disabled = false;
        const select = $("#auth-mfa-factor");
        select.replaceChildren();
        pendingMfaFactors.forEach((factor, index) => {
          const option = document.createElement("option");
          option.value = factor.id;
          option.textContent = factor.friendly_name || copy("Authenticator cihazı ", "Authenticator device ") + (index + 1);
          select.append(option);
        });
        $("#auth-mfa-code").value = "";
        setStatus("#auth-status", "İkinci doğrulama olmadan Passport açılamaz.", "Passport stays locked until second-factor verification.");
        return;
      }
      pendingMfaFactors = [];
      $("#auth-mfa-form").hidden = true;
      await loadPassport(session.user, true);
    } catch (error) {
      if (sequence !== authGateSequence) return;
      $("#auth-panel").hidden = false;
      $("#passport-panel").hidden = true;
      $("#auth-form").hidden = true;
      $("#recovery-form").hidden = true;
      $("#legacy-form").hidden = true;
      $("#auth-mfa-form").hidden = false;
      $("#auth-mfa-submit").disabled = true;
      $("#auth-mfa-retry").hidden = false;
      setStatus("#auth-status", "Güvenlik doğrulaması yüklenemedi. Hesabın koruma amacıyla kilitli kaldı; bağlantını kontrol edip yeniden dene.", "Security verification could not be loaded. Your account remains locked for protection; check your connection and retry.");
    }
  }

  async function loadMfaSettings() {
    const { data, error } = await client.auth.mfa.listFactors();
    if (error) {
      setStatus("#mfa-status", "Authenticator ayarları alınamadı.", "Could not load authenticator settings.");
      return;
    }
    const factors = (data.totp || []);
    const verified = factors.filter((factor) => factor.status === "verified");
    const list = $("#mfa-factor-list");
    list.replaceChildren();
    if (!verified.length) {
      const note = document.createElement("p");
      note.className = "field-hint";
      note.textContent = copy("Henüz doğrulanmış authenticator cihazı yok. İstersen aşağıdan bir cihaz ekleyebilirsin.", "No verified authenticator device yet. You can add one below.");
      list.append(note);
    }
    verified.forEach((factor, index) => {
      const row = document.createElement("div");
      row.className = "mfa-factor-row";
      const label = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = factor.friendly_name || copy("Authenticator cihazı ", "Authenticator device ") + (index + 1);
      const detail = document.createElement("small");
      detail.textContent = copy("TOTP · etkin", "TOTP · active");
      label.append(name, detail);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "button subtle";
      remove.dataset.mfaRemove = factor.id;
      remove.textContent = copy("Cihazı kaldır", "Remove device");
      row.append(label, remove);
      list.append(row);
    });
    const pill = $("#mfa-status-pill");
    pill.dataset.state = verified.length ? "on" : "off";
    pill.textContent = verified.length ? copy("ETKİN · " + verified.length, "ACTIVE · " + verified.length) : copy("KAPALI", "OFF");
    $("#mfa-enroll").hidden = factors.length >= 10;
  }

  async function beginMfaEnrollment() {
    const button = $("#mfa-enroll");
    button.disabled = true;
    try {
      const { data, error } = await client.auth.mfa.enroll({ factorType: "totp", friendlyName: "Ochre ID authenticator" });
      if (error) throw error;
      enrollmentFactorId = data.id;
      $("#mfa-qr").src = data.totp.qr_code;
      $("#mfa-secret").textContent = data.totp.secret;
      $("#mfa-enrollment").hidden = false;
      $("#mfa-enroll-code").value = "";
      setStatus("#mfa-status", "QR kodunu authenticator uygulamasıyla tara. Ardından uygulamanın ürettiği kodu girerek kurulumu doğrula.", "Scan the QR code with your authenticator app, then enter its code to verify setup.");
      $("#mfa-enroll-code").focus();
    } catch {
      setStatus("#mfa-status", "Authenticator kurulumu başlatılamadı. Daha sonra tekrar dene.", "Could not start authenticator setup. Try again later.");
    } finally { button.disabled = false; }
  }

  function cancelMfaEnrollment() {
    enrollmentFactorId = null;
    $("#mfa-enrollment").hidden = true;
    $("#mfa-qr").removeAttribute("src");
    $("#mfa-secret").textContent = "";
    $("#mfa-enroll-form").reset();
    setStatus("#mfa-status", "Kurulum iptal edildi. Doğrulanmamış cihaz etkin değil.", "Setup cancelled. The unverified device is not active.");
  }

  function setButtonBusy(button, busy, idleText) {
    button.disabled = busy;
    if (busy) { button.setAttribute("aria-busy", "true"); button.textContent = copy("İşleniyor…", "Working…"); }
    else { button.removeAttribute("aria-busy"); button.textContent = idleText; }
  }

  function renderRecoveryCodes(codes) {
    recoveryCodes = Array.isArray(codes) ? codes.slice(0, 10) : [];
    const list = $("#recovery-codes-list");
    list.replaceChildren();
    recoveryCodes.forEach((code) => { const item = document.createElement("li"); item.textContent = code; list.append(item); });
    $("#recovery-codes-output").hidden = recoveryCodes.length !== 10;
  }

  async function issueInitialRecoveryCodes() {
    try {
      const result = await invokeAuth("generate_recovery_codes", {}, true);
      renderRecoveryCodes(result.codes);
      setStatus("#recovery-codes-status", "10 kurtarma kodun hazır. Bu ekrandan ayrılmadan güvenli bir yere kaydet.", "Your 10 recovery codes are ready. Save them securely before leaving this screen.");
      $("#recovery-code-panel").scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center"
      });
    } catch (error) {
      setStatus("#recovery-codes-status", authErrorText(error), authErrorText(error));
    }
  }


  function showSignedOut() {
    activeUserId = null;
    currentUser = null;
    $("#auth-panel").hidden = false;
    $("#passport-panel").hidden = true;
    $("#auth-form").reset();
    $("#recovery-form").reset();
    $("#legacy-form").reset();
    $("#auth-mfa-form").reset();
    $("#auth-submit").disabled = false;
    authGateSequence += 1;
    pendingMfaFactors = [];
    enrollmentFactorId = null;
    $("#auth-mfa-form").hidden = true;
    $("#auth-mfa-submit").disabled = false;
    $("#auth-mfa-retry").hidden = true;
    $("#mfa-enrollment").hidden = true;
    recoveryCodes = [];
    $("#recovery-codes-output").hidden = true;
    setAuthMode("login");
  }

  function renderGames(games, saves) {
    const list = $("#games-list");
    list.replaceChildren();
    if (!games.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy("Henüz kataloğa eklenmiş oyun yok.", "No games have been added to the catalogue yet.");
      list.append(empty);
      return;
    }
    games.forEach((game) => {
      const row = document.createElement("article");
      row.className = "game-card";
      const title = document.createElement("h4");
      title.textContent = game.title;
      const platform = document.createElement("p");
      platform.textContent = (game.platforms || []).map((value) => value === "pc" ? "PC" : value === "android" ? "Android" : value).join(" · ");
      const state = document.createElement("span");
      state.className = "game-state";
      state.textContent = game.status === "available"
        ? copy("KULLANILABİLİR", "AVAILABLE")
        : game.status === "archived" ? copy("ARŞİV", "ARCHIVED") : copy("GELİŞTİRME AŞAMASINDA", "IN DEVELOPMENT");
      const saveCount = saves.filter((save) => save.game_id === game.game_id).length;
      const cloud = document.createElement("p");
      cloud.textContent = saveCount
        ? copy(saveCount + " bulut kayıt alanı", saveCount + " cloud save slot(s)")
        : copy("Bulut kayıt entegrasyonu bekleniyor.", "Cloud-save integration is pending.");
      row.append(title, platform, state, cloud);
      list.append(row);
    });
  }

  function renderSaves(saves, games) {
    const list = $("#saves-list");
    list.replaceChildren();
    if (!saves.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy(
        "Henüz bulut kaydı yok. Desteklenen oyunların kayıtları entegrasyon tamamlandığında burada görünür.",
        "There are no cloud saves yet. Saves from supported games will appear here after integration is complete."
      );
      list.append(empty);
      return;
    }
    saves.forEach((save) => {
      const game = games.find((entry) => entry.game_id === save.game_id);
      const row = document.createElement("article");
      row.className = "save-card";
      const title = document.createElement("h4");
      title.textContent = game ? game.title : save.game_id;
      const slot = document.createElement("p");
      slot.textContent = copy("Kayıt alanı: ", "Save slot: ") + save.slot_key;
      const revision = document.createElement("p");
      revision.textContent = copy("Revizyon: ", "Revision: ") + save.revision;
      const date = document.createElement("p");
      date.textContent = copy("Son güncelleme: ", "Last updated: ") + formatDate(save.updated_at);
      row.append(title, slot, revision, date);
      list.append(row);
    });
  }

  function renderEntitlements(entitlements, games) {
    const list = $("#licenses-list");
    list.replaceChildren();
    if (!entitlements.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy(
        "Bu Ochre ID hesabına henüz platform lisansı bağlanmamış. Mağaza satın alımları doğrulanıp hesapla eşleştirildiğinde burada görünür.",
        "No platform license is linked to this Ochre ID yet. Store purchases will appear here after verification and account linking."
      );
      list.append(empty);
      return;
    }
    entitlements.forEach((entitlement) => {
      const game = games.find((entry) => entry.game_id === entitlement.game_id);
      const row = document.createElement("article");
      row.className = "license-card";
      const title = document.createElement("h4");
      title.textContent = game ? game.title : entitlement.game_id;
      const platform = document.createElement("p");
      platform.textContent = entitlement.platform === "steam" ? "PC · Steam" : "Android · Google Play";
      const state = document.createElement("span");
      state.className = entitlement.status === "active" ? "license-state active" : "license-state revoked";
      state.textContent = entitlement.status === "active" ? copy("ÖMÜR BOYU LİSANS", "LIFETIME LICENSE") : copy("GERİ ALINMIŞ", "REVOKED");
      const term = document.createElement("p");
      term.textContent = entitlement.expires_at
        ? copy("Bitiş: ", "Expires: ") + formatDate(entitlement.expires_at)
        : copy("Tek seferlik satın alma · Süresiz erişim", "One-time purchase · Lifetime access");
      row.append(title, platform, state, term);
      list.append(row);
    });
  }

  function renderFriends(rows, profiles, userId) {
    const list = $("#friends-list");
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy("Henüz arkadaşın yok. OCH- oyuncu kimliğiyle arkadaş ekleyebilirsin.", "You have no friends yet. Add players using their OCH- ID.");
      list.append(empty);
      return;
    }
    const byId = new Map(profiles.map((profile) => [profile.user_id, profile]));
    rows.forEach((relation) => {
      const incoming = relation.addressee_id === userId && relation.status === "pending";
      const otherId = relation.requester_id === userId ? relation.addressee_id : relation.requester_id;
      const profile = byId.get(otherId);
      const row = document.createElement("article");
      row.className = "friend-row";
      const identity = document.createElement("div");
      identity.className = "friend-identity";
      const name = document.createElement("strong");
      name.textContent = profile?.display_name || copy("Oyuncu", "Player");
      const id = document.createElement("small");
      id.textContent = profile?.player_id || "OCH-";
      identity.append(name, id);
      const state = document.createElement("span");
      state.className = "friend-state";
      state.textContent = relation.status === "accepted"
        ? copy("ARKADAŞ", "FRIEND")
        : incoming ? copy("GELEN İSTEK", "INCOMING REQUEST")
          : relation.status === "declined" ? copy("REDDEDİLDİ", "DECLINED")
            : copy("İSTEK GÖNDERİLDİ", "REQUEST SENT");
      const actions = document.createElement("div");
      actions.className = "friend-actions";
      if (incoming) {
        actions.append(
          makeActionButton("accept", relation.id, copy("Kabul et", "Accept")),
          makeActionButton("decline", relation.id, copy("Reddet", "Decline"))
        );
      } else if (relation.status === "accepted") {
        actions.append(makeActionButton("remove", relation.id, copy("Kaldır", "Remove")));
      }
      row.append(identity, state, actions);
      list.append(row);
    });
  }

  function makeActionButton(action, id, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-action";
    button.dataset.friendAction = action;
    button.dataset.friendId = id;
    button.textContent = label;
    return button;
  }

  function renderAchievements(unlocks, catalogue, games) {
    const list = $("#achievements-list");
    list.replaceChildren();
    if (!catalogue.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy("Oyunlara ait resmî başarım kataloğu henüz yayımlanmadı.", "The official achievement catalogue has not been published yet.");
      list.append(empty);
      $("#stat-achievements").textContent = "0";
      return;
    }
    const unlocked = new Map(unlocks.map((item) => [item.game_id + ":" + item.achievement_key, item]));
    const verifiedCount = unlocks.filter((item) => item.verification_status === "server_verified").length;
    $("#stat-achievements").textContent = String(verifiedCount);
    catalogue.forEach((achievement) => {
      const unlock = unlocked.get(achievement.game_id + ":" + achievement.achievement_key);
      const isUnlocked = Boolean(unlock);
      const game = games.find((entry) => entry.game_id === achievement.game_id);
      const row = document.createElement("article");
      row.className = "achievement-row" + (isUnlocked ? " unlocked" : " locked");
      const badge = document.createElement("span");
      badge.className = "achievement-symbol";
      badge.textContent = isUnlocked ? "✦" : "·";
      const text = document.createElement("div");
      text.className = "achievement-copy";
      const title = document.createElement("strong");
      title.textContent = achievement.is_secret && !isUnlocked ? copy("Gizli başarım", "Hidden achievement") : (locale === "en" && achievement.title_en ? achievement.title_en : achievement.title);
      const description = document.createElement("p");
      description.textContent = achievement.is_secret && !isUnlocked ? copy("Açıklama gizli.", "Description hidden.") : (locale === "en" && achievement.description_en ? achievement.description_en : achievement.description);
      const gameName = document.createElement("small");
      gameName.textContent = game ? game.title : achievement.game_id;
      text.append(title, description, gameName);
      const status = document.createElement("span");
      status.className = "achievement-status";
      status.textContent = !unlock ? copy("KİLİTLİ", "LOCKED") : unlock.verification_status === "server_verified" ? copy("DOĞRULANDI", "VERIFIED") : copy("BİLDİRİLDİ", "REPORTED");
      row.append(badge, text, status);
      list.append(row);
    });
  }

  function renderActivity(sessions, games, stats = null) {
    const list = $("#activity-list");
    list.replaceChildren();
    $("#stat-games").textContent = String(stats?.games_played || 0);
    $("#stat-playtime").textContent = formatDuration(stats?.total_playtime_seconds || 0);
    $("#stat-level").textContent = "Lv. " + String(stats?.reported_level || 1);
    $("#stat-xp").textContent = String(stats?.reported_xp || 0) + " XP";
    if (!sessions.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy("Henüz oyun oturumu kaydedilmedi. Oyun entegrasyonu tamamlandığında geçmişin burada görünecek.", "No game sessions have been recorded yet. Your history will appear here after game integration is complete.");
      list.append(empty);
      return;
    }
    sessions.forEach((session) => {
      const game = games.find((entry) => entry.game_id === session.game_id);
      const row = document.createElement("article");
      row.className = "activity-row";
      const title = document.createElement("strong");
      title.textContent = game ? game.title : session.game_id;
      const meta = document.createElement("span");
      meta.textContent = (session.platform === "android" ? "Android" : "PC") + " · " + formatDate(session.started_at);
      const duration = document.createElement("small");
      duration.textContent = session.ended_at ? formatDuration(session.duration_seconds) : copy("Oturum açık", "Session open");
      row.append(title, meta, duration);
      list.append(row);
    });
  }

  async function loadPassport(user, force = false) {
    if (!user || (activeUserId === user.id && !force)) return;
    activeUserId = user.id;
    currentUser = user;
    $("#auth-panel").hidden = true;
    $("#passport-panel").hidden = false;
    const username = String(user.user_metadata?.username || "");
    $("#account-username").textContent = username ? "@" + username : copy("Eski hesap · kullanıcı adı ayarlanmadı", "Legacy account · username not set");
    $("#claim-account-panel").hidden = Boolean(username);
    $("#password-management-panel").hidden = !username;
    $("#recovery-code-panel").hidden = !username;
    setStatus("#dashboard-status", "Oyuncu profilin yükleniyor…", "Loading your player profile…");
    void loadMfaSettings();

    let profileResult = await client.from("ochre_profiles")
      .select("user_id,player_id,display_name,created_at")
      .eq("user_id", user.id).maybeSingle();
    if (!profileResult.error && !profileResult.data) {
      profileResult = await client.from("ochre_profiles")
        .insert({ user_id: user.id })
        .select("user_id,player_id,display_name,created_at").single();
    }
    if (profileResult.error || !profileResult.data) {
      setStatus("#dashboard-status", "Oyuncu profili alınamadı. Veritabanı erişim ilkelerini kontrol etmek gerekiyor.", "Could not load the player profile. Database access policies need to be checked.");
      return;
    }

    const profile = profileResult.data;
    $("#player-id").textContent = profile.player_id;
    $("#display-name").value = profile.display_name || "";
    const passportName = profile.display_name || copy("Oyuncu", "Player");
    $("#passport-player-name").textContent = passportName;
    $("#passport-player-avatar").textContent = initialsFor(passportName) || "O";

    const [gamesResult, savesResult, entitlementsResult, friendsResult, sessionsResult, catalogueResult, unlocksResult, statsResult] = await Promise.all([
      client.from("ochre_game_catalog").select("game_id,title,status,platforms").order("title"),
      client.from("ochre_cloud_saves").select("game_id,slot_key,revision,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }),
      client.from("ochre_entitlements").select("game_id,platform,status,granted_at,expires_at").eq("user_id", user.id).order("granted_at", { ascending: false }),
      client.from("ochre_friends").select("id,requester_id,addressee_id,status,created_at").or("requester_id.eq." + user.id + ",addressee_id.eq." + user.id).order("created_at", { ascending: false }),
      client.from("ochre_game_sessions").select("game_id,platform,started_at,ended_at,duration_seconds").eq("user_id", user.id).order("started_at", { ascending: false }).limit(10),
      client.from("ochre_achievements").select("game_id,achievement_key,title,description,title_en,description_en,points,is_secret,is_active").eq("is_active", true).order("game_id"),
      client.from("ochre_user_achievements").select("game_id,achievement_key,verification_status,unlocked_at").eq("user_id", user.id).order("unlocked_at", { ascending: false }),
      client.from("ochre_player_stats").select("games_played,total_playtime_seconds,session_count,last_played_at,achievements_unlocked,reported_xp,reported_level").eq("user_id", user.id).maybeSingle()
    ]);
    if ([gamesResult,savesResult,entitlementsResult,friendsResult,sessionsResult,catalogueResult,unlocksResult,statsResult].some((result) => result.error)) {
      setStatus("#dashboard-status", "Oyuncu ağı verileri alınamadı. Veritabanı izinlerini kontrol etmek gerekiyor.", "Could not load player-network data. Database permissions need to be checked.");
      return;
    }

    const games = gamesResult.data || [];
    const saves = savesResult.data || [];
    const friends = friendsResult.data || [];
    const friendIds = [...new Set(friends.flatMap((row) => [row.requester_id, row.addressee_id]).filter((id) => id !== user.id))];
    let friendProfiles = [];
    if (friendIds.length) {
      const profilesResult = await client.from("ochre_profiles").select("user_id,player_id,display_name").in("user_id", friendIds);
      if (!profilesResult.error) friendProfiles = profilesResult.data || [];
    }

    renderGames(games, saves);
    renderSaves(saves, games);
    renderEntitlements(entitlementsResult.data || [], games);
    renderFriends(friends, friendProfiles, user.id);
    renderAchievements(unlocksResult.data || [], catalogueResult.data || [], games);
    renderActivity(sessionsResult.data || [], games, statsResult.data || null);
    setStatus("#dashboard-status", "Ochre ID oyuncu ağına bağlandı.", "Connected to the Ochre ID player network.");
  }

  async function refreshPassport() {
    if (currentUser) await loadPassport(currentUser, true);
  }

  $("#language-toggle").addEventListener("click", () => setLanguage(locale === "tr" ? "en" : "tr"));


  document.querySelectorAll("[data-auth-mode]").forEach((tab) => tab.addEventListener("click", () => setAuthMode(tab.dataset.authMode)));
  document.querySelectorAll("[data-password-toggle]").forEach((button) => button.addEventListener("click", () => {
    const input = $("#" + button.dataset.passwordToggle);
    if (!input) return;
    const visible = input.type === "password";
    input.type = visible ? "text" : "password";
    button.textContent = visible ? copy(button.dataset.hideTr || "Gizle", button.dataset.hideEn || "Hide") : copy(button.dataset.showTr || "Göster", button.dataset.showEn || "Show");
  }));

  $("#auth-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = normalizeUsername($("#auth-username").value);
    const password = $("#auth-password").value;
    if (!username) { setStatus("#auth-status", "Kullanıcı adı 3–20 karakter olmalı; yalnızca a–z, 0–9 ve alt çizgi kullanılabilir.", "Username must be 3–20 characters and use only a–z, 0–9 and underscore."); return; }
    if (!validatePassword(password)) { setStatus("#auth-status", "Parola 12–72 UTF-8 bayt aralığında olmalı.", "Password must be 12–72 UTF-8 bytes."); return; }
    const button = $("#auth-submit"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      let result;
      if (authMode === "register") {
        const confirmation = $("#auth-password-confirm").value, displayName = $("#auth-display-name").value.trim();
        if (password !== confirmation) throw new Error("password_mismatch");
        if (displayName && (displayName.length < 2 || displayName.length > 24)) throw new Error("invalid_input");
        result = await invokeAuth("register", { username, password, display_name: displayName || username });
        if (!result.session) { setStatus("#auth-status", "Hesabın oluşturuldu. Şimdi kullanıcı adın ve parolanla giriş yap.", "Your account was created. Sign in with your username and password."); return; }
        await applyAuthSession(result);
        setStatus("#dashboard-status", "Ochre ID hesabın oluşturuldu. Kurtarma kodlarını güvenli yere kaydet.", "Your Ochre ID account was created. Save your recovery codes securely.");
        await issueInitialRecoveryCodes();
      } else {
        result = await invokeAuth("login", { username, password });
        await applyAuthSession(result);
        setStatus("#dashboard-status", "Ochre ID oturumu açıldı.", "Signed in to Ochre ID.");
      }
    } catch (error) {
      const message = error?.message === "password_mismatch" ? copy("Parolalar eşleşmiyor.", "Passwords do not match.") : authErrorText(error);
      setStatus("#auth-status", message, message);
    } finally { setButtonBusy(button, false, idleText); }
  });

  $("#auth-mfa-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const factorId = $("#auth-mfa-factor").value;
    const code = normalizeTotpCode($("#auth-mfa-code").value);
    if (!factorId || !isTotpCode(code)) {
      setStatus("#auth-status", "Authenticator uygulamasından gelen 6 haneli kodu gir.", "Enter the 6-digit code from your authenticator app.");
      return;
    }
    const button = $("#auth-mfa-submit"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const { data: challenge, error: challengeError } = await client.auth.mfa.challenge({ factorId });
      if (challengeError) throw challengeError;
      const { error: verifyError } = await client.auth.mfa.verify({ factorId, challengeId: challenge.id, code });
      if (verifyError) throw verifyError;
      const { data: sessionData, error: sessionError } = await client.auth.getSession();
      if (sessionError || !sessionData.session) throw new Error("session_required");
      await routeAuthenticatedSession(sessionData.session);
    } catch {
      $("#auth-mfa-code").value = "";
      setStatus("#auth-status", "Kod doğrulanamadı. Süresi dolmamış yeni kodu kontrol edip tekrar dene.", "Code could not be verified. Check the current code and try again.");
    } finally { setButtonBusy(button, false, idleText); }
  });

  $("#auth-mfa-retry").addEventListener("click", async () => {
    $("#auth-mfa-retry").disabled = true;
    const { data, error } = await client.auth.getSession();
    if (!error && data.session) await routeAuthenticatedSession(data.session);
    $("#auth-mfa-retry").disabled = false;
  });

  $("#auth-mfa-cancel").addEventListener("click", async () => {
    await client.auth.signOut({ scope: "local" });
    showSignedOut();
  });

  $("#recovery-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = normalizeUsername($("#recovery-username").value), code = normalizeRecoveryCode($("#recovery-code").value);
    const password = $("#recovery-password").value, confirmation = $("#recovery-password-confirm").value;
    if (!username || !isRecoveryCode(code)) { setStatus("#auth-status", "Kullanıcı adını ve 20 karakterlik kurtarma kodunu kontrol et.", "Check your username and 20-character recovery code."); return; }
    if (!validatePassword(password) || password !== confirmation) {
      const tr = password !== confirmation ? "Parolalar eşleşmiyor." : "Parola 12–72 UTF-8 bayt aralığında olmalı.";
      const en = password !== confirmation ? "Passwords do not match." : "Password must be 12–72 UTF-8 bytes.";
      setStatus("#auth-status", tr, en); return;
    }
    const button = $("#recovery-submit"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const result = await invokeAuth("recover", { username, recovery_code: code, new_password: password });
      if (result.session) {
        await applyAuthSession(result);
        setStatus("#dashboard-status", "Parolan yenilendi. Kullanılan kurtarma kodu artık geçersiz.", "Your password was reset. The recovery code you used is now invalid.");
      } else {
        setAuthMode("login");
        setStatus("#auth-status", "Parolan yenilendi. Yeni parolanla giriş yapabilirsin.", "Your password was reset. You can now sign in with the new password.");
      }
    } catch (error) { setStatus("#auth-status", authErrorText(error), authErrorText(error)); }
    finally { setButtonBusy(button, false, idleText); }
  });

  $("#legacy-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("#legacy-email").value.trim(), password = $("#legacy-password").value;
    if (!email || !password) { setStatus("#auth-status", "Mevcut e-posta ve parolanı gir.", "Enter your existing email and password."); return; }
    const button = $("#legacy-submit"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error || !data.session) throw new Error("invalid_credentials");
      await routeAuthenticatedSession(data.session);
      setStatus("#dashboard-status", "Eski hesabına giriş yaptın. Güvenlik bölümünden kullanıcı adı ve parola sistemine geçebilirsin.", "You signed in to your legacy account. Upgrade to username and password in Security.");
    } catch (error) { setStatus("#auth-status", authErrorText(error), authErrorText(error)); }
    finally { setButtonBusy(button, false, idleText); }
  });

  $("#claim-account-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return showSignedOut();
    const username = normalizeUsername($("#claim-username").value), password = $("#claim-password").value, confirmation = $("#claim-password-confirm").value;
    if (!username || !validatePassword(password) || password !== confirmation) {
      const tr = !username ? "Kullanıcı adı biçimini kontrol et." : password !== confirmation ? "Parolalar eşleşmiyor." : "Parola 12–72 UTF-8 bayt aralığında olmalı.";
      const en = !username ? "Check the username format." : password !== confirmation ? "Passwords do not match." : "Password must be 12–72 UTF-8 bytes.";
      setStatus("#claim-status", tr, en); return;
    }
    const button = $("#claim-account-form button[type=submit]"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      await invokeAuth("claim", { username, password }, true);
      const { data, error } = await client.auth.refreshSession();
      if (error || !data.session?.user) throw new Error("service_unavailable");
      await loadPassport(data.session.user, true);
      setStatus("#dashboard-status", "Eski hesabın Ochre ID kullanıcı adına bağlandı. Oyuncu kimliğin ve mevcut verilerin korundu.", "Your legacy account is now linked to an Ochre ID username. Your player ID and existing data were preserved.");
      await issueInitialRecoveryCodes();
    } catch (error) { setStatus("#claim-status", authErrorText(error), authErrorText(error)); }
    finally { setButtonBusy(button, false, idleText); }
  });

  $("#mfa-enroll").addEventListener("click", beginMfaEnrollment);

  $("#mfa-enroll-cancel").addEventListener("click", cancelMfaEnrollment);

  $("#mfa-enroll-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const code = normalizeTotpCode($("#mfa-enroll-code").value);
    if (!enrollmentFactorId || !isTotpCode(code)) {
      setStatus("#mfa-status", "6 haneli authenticator kodunu gir.", "Enter the 6-digit authenticator code.");
      return;
    }
    const button = $("#mfa-enroll-form button[type=submit]"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const { data: challenge, error: challengeError } = await client.auth.mfa.challenge({ factorId: enrollmentFactorId });
      if (challengeError) throw challengeError;
      const { error: verifyError } = await client.auth.mfa.verify({ factorId: enrollmentFactorId, challengeId: challenge.id, code });
      if (verifyError) throw verifyError;
      enrollmentFactorId = null;
      $("#mfa-enrollment").hidden = true;
      $("#mfa-qr").removeAttribute("src");
      $("#mfa-secret").textContent = "";
      $("#mfa-enroll-form").reset();
      setStatus("#mfa-status", "İki aşamalı doğrulama etkin. Diğer açık oturumlar güvenlik için kapatıldı.", "Two-factor authentication is active. Other open sessions were signed out for security.");
      await loadMfaSettings();
      const { data: sessionData } = await client.auth.getSession();
      if (sessionData.session) await routeAuthenticatedSession(sessionData.session);
    } catch {
      setStatus("#mfa-status", "Kod doğrulanamadı. Uygulamadaki güncel kodu tekrar dene.", "Code could not be verified. Try the current code from your app.");
    } finally { setButtonBusy(button, false, idleText); }
  });

  $("#mfa-factor-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-mfa-remove]");
    if (!button) return;
    if (!window.confirm(copy("Bu authenticator cihazını kaldırmak istediğine emin misin?", "Are you sure you want to remove this authenticator device?"))) return;
    button.disabled = true;
    const { error } = await client.auth.mfa.unenroll({ factorId: button.dataset.mfaRemove });
    if (error) {
      button.disabled = false;
      setStatus("#mfa-status", "Authenticator cihazı kaldırılamadı. Güvenlik doğrulamasını tamamladığından emin ol.", "Could not remove the authenticator device. Make sure you completed security verification.");
      return;
    }
    const { data: sessionData } = await client.auth.refreshSession();
    if (sessionData.session) await routeAuthenticatedSession(sessionData.session);
    await loadMfaSettings();
    setStatus("#mfa-status", "Authenticator cihazı kaldırıldı.", "Authenticator device removed.");
  });

  $("#sign-out-other-sessions").addEventListener("click", async () => {
    if (!window.confirm(copy("Bu cihaz dışındaki bütün Ochre ID oturumları kapatılacak. Devam edilsin mi?", "All Ochre ID sessions except this device will be signed out. Continue?"))) return;
    const button = $("#sign-out-other-sessions"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const { error } = await client.auth.signOut({ scope: "others" });
      if (error) throw error;
      setStatus("#mfa-status", "Diğer cihazlardaki oturumlar kapatıldı. Bu cihaz açık kaldı.", "Other device sessions were revoked. This device remains signed in.");
    } catch {
      setStatus("#mfa-status", "Diğer oturumlar kapatılamadı. Daha sonra tekrar dene.", "Could not revoke other sessions. Try again later.");
    } finally { setButtonBusy(button, false, idleText); }
  });

  $("#recovery-codes-generate").addEventListener("click", async () => {
    const button = $("#recovery-codes-generate"), idleText = button.textContent;
    setButtonBusy(button, true, idleText);
    try {
      const result = await invokeAuth("generate_recovery_codes", {}, true);
      renderRecoveryCodes(result.codes);
      setStatus("#recovery-codes-status", "10 yeni kurtarma kodu oluşturuldu. Önceki kullanılmamış kodlar artık geçersiz.", "10 new recovery codes were created. Previous unused codes are now invalid.");
    } catch (error) { setStatus("#recovery-codes-status", authErrorText(error), authErrorText(error)); }
    finally { setButtonBusy(button, false, idleText); }
  });

  $("#recovery-codes-copy").addEventListener("click", async () => {
    if (recoveryCodes.length !== 10) return;
    const text = recoveryCodes.join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("#recovery-codes-status", "Kurtarma kodları panoya kopyalandı.", "Recovery codes copied to clipboard.");
    } catch {
      const area = document.createElement("textarea");
      area.value = text; area.setAttribute("readonly", ""); area.style.position = "fixed"; area.style.opacity = "0";
      document.body.append(area); area.select();
      const copied = document.execCommand("copy"); area.remove();
      setStatus("#recovery-codes-status", copied ? "Kurtarma kodları panoya kopyalandı." : "Kodları listeden elle kopyalayabilirsin.", copied ? "Recovery codes copied to clipboard." : "You can copy the codes manually from the list.");
    }
  });

  $("#recovery-codes-download").addEventListener("click", () => {
    if (recoveryCodes.length !== 10) return;
    const blob = new Blob([["OCHRE ID — ONE-TIME RECOVERY CODES", "Store these codes securely. Each code can be used once.", "", ...recoveryCodes].join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url; link.download = "ochre-id-recovery-codes.txt"; link.click(); URL.revokeObjectURL(url);
  });

  $("#profile-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return showSignedOut();
    const displayName = $("#display-name").value.trim();
    if (displayName && (displayName.length < 2 || displayName.length > 24)) {
      setStatus("#profile-status", "Görünen ad 2–24 karakter olmalı.", "Display name must be 2–24 characters.");
      return;
    }
    const { error } = await client.from("ochre_profiles").update({ display_name: displayName || null }).eq("user_id", currentUser.id);
    if (error) {
      setStatus("#profile-status", "Profil güncellenemedi. Lütfen tekrar dene.", "Profile could not be updated. Please try again.");
      return;
    }
    const passportName = displayName || copy("Oyuncu", "Player");
    $("#passport-player-name").textContent = passportName;
    $("#passport-player-avatar").textContent = initialsFor(passportName) || "O";
    setStatus("#profile-status", "Profilin güncellendi.", "Your profile has been updated.");
  });

  $("#game-password-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = $("#game-password").value;
    const confirmation = $("#game-password-confirm").value;
    if (password.length < 12 || password.length > 72) {
      setStatus("#password-status", "Ochre ID parolası 12–72 karakter olmalı.", "Ochre ID password must be 12–72 characters.");
      return;
    }
    if (password !== confirmation) {
      setStatus("#password-status", "Parolalar eşleşmiyor.", "The passwords do not match.");
      return;
    }
    const { data: sessionData } = await client.auth.getSession();
    if (!sessionData.session) {
      setStatus("#password-status", "Önce Ochre ID hesabına giriş yap.", "Sign in to your Ochre ID account first.");
      return;
    }
    const { error } = await client.auth.updateUser({ password });
    if (error) {
      setStatus("#password-status", "Ochre ID parolası ayarlanamadı. Lütfen daha sonra tekrar dene.", "The Ochre ID password could not be set. Please try again later.");
      return;
    }
    $("#game-password-form").reset();
    setStatus("#password-status", "Parolan güncellendi. Yeni parolanla tüm Ochre ID oturumlarını açabilirsin.", "Your password was updated. Use it for future Ochre ID sign-ins.");
  });

  $("#friend-search-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return showSignedOut();
    const playerId = $("#friend-player-id").value.trim().toUpperCase();
    if (!/^OCH-[A-F0-9]{10}$/.test(playerId)) {
      setStatus("#friend-status", "Geçerli bir OCH- oyuncu kimliği gir.", "Enter a valid OCH- player ID.");
      return;
    }
    setStatus("#friend-status", "Oyuncu aranıyor…", "Searching for player…");
    const { data: target, error: searchError } = await client.from("ochre_profiles")
      .select("user_id,player_id,display_name").eq("player_id", playerId).maybeSingle();
    if (searchError || !target) {
      setStatus("#friend-status", "Bu oyuncu kimliği bulunamadı.", "This player ID was not found.");
      return;
    }
    if (target.user_id === currentUser.id) {
      setStatus("#friend-status", "Kendini arkadaş olarak ekleyemezsin.", "You cannot add yourself as a friend.");
      return;
    }
    const { error } = await client.from("ochre_friends").insert({ requester_id: currentUser.id, addressee_id: target.user_id });
    if (error) {
      setStatus("#friend-status", /duplicate|unique/i.test(error.message || "")
        ? "Bu oyuncuyla zaten bekleyen veya kabul edilmiş bir bağlantın var."
        : "Arkadaş isteği gönderilemedi. Lütfen tekrar dene.",
        /duplicate|unique/i.test(error.message || "")
        ? "A pending or accepted connection with this player already exists."
        : "The friend request could not be sent. Please try again.");
      return;
    }
    $("#friend-search-form").reset();
    setStatus("#friend-status", "Arkadaş isteği gönderildi.", "Friend request sent.");
    await refreshPassport();
  });

  $("#friends-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-friend-action]");
    if (!button || !currentUser) return;
    const action = button.dataset.friendAction;
    const id = button.dataset.friendId;
    button.disabled = true;
    let result;
    if (action === "accept" || action === "decline") {
      result = await client.from("ochre_friends").update({ status: action === "accept" ? "accepted" : "declined" }).eq("id", id);
    } else if (action === "remove") {
      result = await client.from("ochre_friends").delete().eq("id", id);
    }
    if (result?.error) {
      button.disabled = false;
      setStatus("#dashboard-status", "Arkadaş işlemi tamamlanamadı.", "The friend action could not be completed.");
      return;
    }
    await refreshPassport();
  });

  $("#sign-out").addEventListener("click", async () => {
    const { error } = await client.auth.signOut({ scope: "local" });
    if (error) {
      setStatus("#dashboard-status", "Oturum kapatılamadı. Tekrar dene.", "Could not sign out. Please try again.");
      return;
    }
    showSignedOut();
  });

  client.auth.onAuthStateChange((_event, session) => {
    if (session?.user) window.setTimeout(() => routeAuthenticatedSession(session), 0);
    else showSignedOut();
  });
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      setStatus("#auth-status", "Oturum bilgisi alınamadı. Sayfayı yenileyebilirsin.", "Could not read the session. You can refresh the page.");
      return;
    }
    if (data.session?.user) routeAuthenticatedSession(data.session);
  });

  $("#year").textContent = String(new Date().getFullYear());
  setLanguage(locale);
  setAuthMode("login");
})();