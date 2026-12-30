import { getPasswordStrength, validatePassword, validateNewPassword, normalizeUsername, normalizeRecoveryCode, isRecoveryCode } from "./ochre-id-auth-core.mjs?v=20261230-8";

(() => {
  "use strict";

  const SUPABASE_URL = "https://uwzkkwzchgqrbhpgaott.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Gwy2ro-7kdZH39egqA3EWg_oaW20wh8";
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  const $ = (selector) => document.querySelector(selector);
  let locale = document.documentElement.lang === "en" ? "en" : "tr";
  let activeUserId = null;
  let currentUser = null;
  let authMode = "signup";
  let mfaChallengePending = false;
  let mfaEnrollFactorId = null;
  let loginChallengeFactorId = null;
  let loginChallengeId = null;
  let accountLoadingFinished = false;
  let recoveryCodes = [];

  function finishAccountLoading() {
    if (accountLoadingFinished) return;
    accountLoadingFinished = true;
    const skeleton = $("#of-account-skeleton");
    if (skeleton) skeleton.hidden = true;
    document.querySelector(".account-layout")?.setAttribute("aria-busy", "false");
    document.body.classList.add("of-account-ready");
  }

  const copy = (tr, en) => locale === "en" ? en : tr;
  function setAuthStep(step) {
    const activeStep = Math.max(1, Math.min(3, Number(step) || 1));
    document.querySelectorAll(".auth-steps").forEach((list) => {
      const items = [...list.querySelectorAll("[data-auth-step]")];
      list.style.setProperty("--auth-step-progress", String(items.length > 1 ? (activeStep - 1) / (items.length - 1) : 0));
      items.forEach((item, index) => {
        const current = index + 1 === activeStep;
        const complete = index + 1 < activeStep;
        const marker = item.querySelector(".auth-step-marker");
        item.classList.toggle("is-current", current);
        item.classList.toggle("is-complete", complete);
        if (marker) marker.textContent = complete ? "✓" : String(index + 1);
        if (current) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
    });
  }
  function setAuthMode(mode) {
    authMode = mode === "login" ? "login" : "signup";
    setAuthStep(1);
    document.querySelectorAll("[data-auth-mode]").forEach((button) => {
      const active = button.dataset.authMode === authMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $("#auth-title").textContent = copy(authMode === "signup" ? "Yeni Ochre ID oluştur." : "Ochre ID hesabına giriş yap.", authMode === "signup" ? "Create your Ochre ID." : "Sign in to your Ochre ID.");
    $("#auth-copy").textContent = copy(
      authMode === "signup" ? "Kullanıcı adın ve güçlü parolanla ücretsiz hesap oluştur. E-posta veya telefon gerekmez." : "Ochre kullanıcı adını ve parolanı kullanarak giriş yap.",
      authMode === "signup" ? "Create a free account with a username and strong password. No email or phone required." : "Sign in with your Ochre username and password."
    );
    $("#auth-submit-label").textContent = copy(authMode === "signup" ? "Ücretsiz hesap oluştur" : "Giriş yap", authMode === "signup" ? "Create free account" : "Sign in");
    $("#auth-register-fields").hidden = authMode !== "signup";
    $("#auth-password").minLength = authMode === "signup" ? 12 : 8;
    $("#auth-password").autocomplete = authMode === "signup" ? "new-password" : "current-password";
    $("#auth-password-confirm").disabled = authMode !== "signup";
    $("#auth-password-confirm").required = authMode === "signup";
    $("#auth-display-name").disabled = authMode !== "signup";
    $("#auth-mode-switch").hidden = false;
    $("#auth-form").hidden = false;
    $("#recovery-form").hidden = true;
    $("#legacy-form").hidden = true;
    $("#reset-password").hidden = authMode !== "login";
    $("#legacy-login-link").hidden = authMode !== "login";
  }
  setAuthMode(authMode);
  const setStatus = (selector, tr, en) => {
    const node = $(selector);
    if (node) node.textContent = copy(tr, en);
  };
  async function invokeAuth(action, payload = {}, requireSession = false) {
    const { data, error } = await client.auth.getSession();
    if (error) return { data: null, error };
    if (requireSession && !data.session) return { data: null, error: new Error("session_required") };
    return client.functions.invoke("ochre-id-auth", { body: { action, ...payload } });
  }
  async function authErrorCode(error) {
    if (error?.context && typeof error.context.clone === "function") {
      try {
        const payload = await error.context.clone().json();
        if (payload?.error) return payload.error;
      } catch (_) {}
    }
    return error?.message || "service_unavailable";
  }
  window.ochreIDClient = client;
  window.ochreIDCall = invokeAuth;
  function authErrorText(code) {
    const messages = {
      invalid_username: ["Kullanıcı adı 3–20 karakter olmalı ve yalnızca İngilizce harf, rakam veya alt çizgi içermeli.", "Username must be 3–20 characters and use only English letters, numbers or underscores."],
      invalid_input: ["Girilen bilgileri kontrol et.", "Check the information you entered."],
      invalid_credentials: ["Kullanıcı adı veya parola hatalı.", "Username or password is incorrect."],
      username_unavailable: ["Bu kullanıcı adı kullanılamıyor. Başka bir ad seç.", "That username is unavailable. Choose another."],
      password_policy: ["Parola en az 12 karakter olmalı ve küçük/büyük harf, rakam ve sembol içermeli.", "Password must be at least 12 characters and include lowercase, uppercase, a number and a symbol."],
      password_compromised: ["Bu parola bilinen veri sızıntılarında bulundu. Farklı bir parola seç.", "This password appears in known data breaches. Choose a different password."],
      password_check_unavailable: ["Parola güvenlik denetimi şu anda yapılamıyor. Güvenlik için işlem durduruldu; daha sonra tekrar dene.", "The password safety check is unavailable. The operation was stopped for safety; try again later."],
      rate_limited: ["Çok fazla deneme yapıldı. Bir süre bekleyip tekrar dene.", "Too many attempts. Wait a while and try again."],
      recovery_invalid: ["Kullanıcı adı veya kurtarma kodu geçersiz ya da daha önce kullanılmış.", "Username or recovery code is invalid or has already been used."],
      account_already_linked: ["Bu hesap zaten bir Ochre kullanıcı adına bağlı.", "This account is already linked to an Ochre username."],
      account_upgrade_failed: ["Mevcut hesap yükseltilemedi. Hesap verilerin korunuyor; daha sonra tekrar dene.", "The existing account could not be upgraded. Your account data remains intact; try again later."],
      session_required: ["Oturumun sona ermiş. Yeniden giriş yap.", "Your session has expired. Sign in again."],
      mfa_required: ["Bu işlem için iki adımlı doğrulamayı tamamlamalısın. Yeniden giriş yapıp doğrulama kodunu gir.", "Complete two-factor verification for this action. Sign in again and enter your authenticator code."],
      mfa_status_unavailable: ["İki adımlı doğrulama durumu doğrulanamadı. Güvenlik için işlem durduruldu; daha sonra tekrar dene.", "Could not verify your two-factor status. The operation was stopped for safety; try again later."],
      trusted_client_ip_unavailable: ["Güvenli bağlantı doğrulanamadı. Bir süre sonra tekrar dene.", "The trusted connection could not be verified. Try again later."],
      rate_limit_store_unavailable: ["Güvenlik servisi şu anda yanıt vermiyor. İşlem güvenlik için durduruldu.", "The security service is unavailable. The operation was stopped for safety."],
      service_unavailable: ["Kimlik servisine şu anda ulaşılamıyor. Daha sonra tekrar dene.", "The identity service is temporarily unavailable. Try again later."]
    };
    const message = messages[code] || messages.service_unavailable;
    return copy(message[0], message[1]);
  }
  async function applyAuthSession(session) {
    if (!session?.access_token || !session?.refresh_token) throw new Error("service_unavailable");
    const { data, error } = await client.auth.setSession({ access_token: session.access_token, refresh_token: session.refresh_token });
    if (error) throw error;
    if (data.session?.user) await loadPassport(data.session.user, true);
  }
  function renderRecoveryCodes(codes) {
    recoveryCodes = Array.isArray(codes) ? codes.slice(0, 10) : [];
    const list = $("#recovery-codes-list");
    list.replaceChildren();
    recoveryCodes.forEach((code) => {
      const item = document.createElement("li");
      item.textContent = code;
      list.append(item);
    });
    list.hidden = recoveryCodes.length !== 10;
    $("#recovery-codes-copy").disabled = recoveryCodes.length !== 10;
    $("#recovery-codes-download").disabled = recoveryCodes.length !== 10;
  }
  async function issueInitialRecoveryCodes() {
    const { data, error } = await invokeAuth("generate_recovery_codes", {}, true);
    if (error) throw new Error(await authErrorCode(error));
    renderRecoveryCodes(data?.codes);
    if (recoveryCodes.length !== 10) throw new Error("recovery_setup_failed");
    $("#recovery-code-panel").hidden = false;
    setAuthStep(3);
    setStatus("#recovery-codes-status", "10 kurtarma kodun hazır. Bu ekrandan ayrılmadan güvenli bir yere kaydet.", "Your 10 recovery codes are ready. Save them securely before leaving this screen.");
  }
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
    document.title = "Ochre ID — Ochre Passport | Ochre Foundry";
    setAuthMode(authMode);
  }

  function showSignedOut() {
    if (window.ochreIDPresenceTimer) { clearInterval(window.ochreIDPresenceTimer); window.ochreIDPresenceTimer = null; }
    if (window.ochreIDPresencePoller) { clearInterval(window.ochreIDPresencePoller); window.ochreIDPresencePoller = null; }
    window.ochreIDFriendIds = [];
    if (window.ochreIDUserId && window.ochreIDClient) window.ochreIDClient.from("ochre_player_presence").delete().eq("user_id", window.ochreIDUserId).then(() => {});
    window.ochreIDUserId = null;
    window.ochreIDProfile = null;
    window.ochreIDSecurityEvents = null;
    window.ochreIDCloudUsage = null;
    window.ochreIDBlocks = null;
    activeUserId = null;
    currentUser = null;
    $("#auth-panel").hidden = false;
    $("#passport-panel").hidden = true;
    $("#auth-form").reset();
    $("#recovery-form").reset();
    $("#legacy-form").reset();
    $("#claim-account-form").reset();
    $("#auth-submit").disabled = false;
    $("#auth-submit").setAttribute("aria-busy", "false");
    $("#auth-mode-switch").hidden = false;
    $("#auth-form").hidden = false;
    $("#recovery-form").hidden = true;
    $("#legacy-form").hidden = true;
    $("#mfa-login-form").hidden = true;
    $("#claim-account-form").hidden = true;
    $("#game-password-form").hidden = true;
    $("#recovery-code-panel").hidden = true;
    renderRecoveryCodes([]);
    setAuthMode("signup");
    mfaChallengePending = false;
    loginChallengeFactorId = null;
    loginChallengeId = null;
    finishAccountLoading();
  }

  async function refreshMfaStatus() {
    if (!currentUser) return;
    const { data, error } = await client.auth.mfa.listFactors();
    if (error) { $("#mfa-state").textContent = copy("DURUM ALINAMADI", "STATUS UNAVAILABLE"); setStatus("#mfa-status", "Güvenlik durumu alınamadı.", "Could not load security status."); return; }
    const factors = (data.totp || []).filter((factor) => factor.status === "verified");
    $("#mfa-state").textContent = factors.length ? copy("ETKİN", "ENABLED") : copy("KAPALI", "OFF");
    $("#mfa-state").classList.toggle("enabled", factors.length > 0);
    $("#mfa-enroll").hidden = factors.length > 0;
    $("#mfa-remove").hidden = factors.length === 0;
  }

  function showMfaBlocked(tr, en) {
    $("#auth-panel").hidden = false; $("#passport-panel").hidden = true;
    $("#auth-mode-switch").hidden = true;
    $("#auth-form").hidden = true; $("#reset-password").hidden = true; $("#legacy-login-link").hidden = true; $("#recovery-form").hidden = true; $("#legacy-form").hidden = true;
    $("#mfa-login-form").hidden = false;
    $("#mfa-login-code").disabled = true;
    $("#mfa-login-form button[type='submit']").disabled = true;
    setStatus("#auth-status", tr, en);
  }

  async function beginLoginMfa(user) {
    if (mfaChallengePending) return;
    mfaChallengePending = true; currentUser = user;
    const { data, error } = await client.auth.mfa.listFactors();
    if (error) { mfaChallengePending = false; showMfaBlocked("Güvenlik faktörü alınamadı. Güvenli giriş için oturum durduruldu.", "Could not load the security factor. The session was paused for safety."); return; }
    const factor = (data.totp || []).find((item) => item.status === "verified");
    if (!factor) { mfaChallengePending = false; showMfaBlocked("Bu hesapta desteklenmeyen bir doğrulama yöntemi var. Bu ekrandan kod doğrulanamıyor; oturumu kapatıp desteklenen yöntemi yapılandır.", "This account has an unsupported verification method. It cannot be verified here; sign out and configure a supported method."); return; }
    const challenge = await client.auth.mfa.challenge({ factorId: factor.id });
    if (challenge.error) { mfaChallengePending = false; showMfaBlocked("Doğrulama isteği başlatılamadı. Güvenli giriş için oturum durduruldu.", "Could not start the verification challenge. The session was paused for safety."); return; }
    loginChallengeFactorId = factor.id; loginChallengeId = challenge.data.id;
    $("#auth-panel").hidden = false; $("#passport-panel").hidden = true;
    $("#auth-mode-switch").hidden = true;
    $("#auth-form").hidden = true; $("#reset-password").hidden = true; $("#legacy-login-link").hidden = true; $("#recovery-form").hidden = true; $("#legacy-form").hidden = true;
    $("#mfa-login-form").hidden = false; $("#mfa-login-code").disabled = false; $("#mfa-login-form button[type='submit']").disabled = false; $("#mfa-login-code").value = ""; $("#mfa-login-code").focus();
    setStatus("#auth-status", "Giriş için doğrulama uygulamasındaki kodu gir.", "Enter your authenticator code to sign in.");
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
      const remove = makeActionButton("delete-save", save.id, copy("Kaydı sil", "Delete save"));
      row.append(title, slot, revision, date, remove);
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


  function renderPlatformAccounts(accounts) {
    const list = $("#platform-accounts-list");
    list.replaceChildren();
    const providers = [
      { key: "steam", label: "Steam", platform: "PC" },
      { key: "google_play", label: "Google Play", platform: "Android" }
    ];
    providers.forEach((provider) => {
      const account = accounts.find((entry) => entry.platform === provider.key);
      const row = document.createElement("article");
      row.className = "connection-row";
      const identity = document.createElement("div");
      identity.className = "connection-copy";
      const title = document.createElement("strong");
      title.textContent = provider.label;
      const detail = document.createElement("small");
      detail.textContent = account
        ? copy(provider.platform + " · Son doğrulama: " + formatDate(account.last_verified_at), provider.platform + " · Last verified: " + formatDate(account.last_verified_at))
        : copy(provider.platform + " · Bağlı değil", provider.platform + " · Not connected");
      identity.append(title, detail);
      const state = document.createElement("span");
      state.className = account ? "connection-state connected" : "connection-state";
      state.textContent = account ? copy("DOĞRULANDI", "VERIFIED") : copy("BAĞLI DEĞİL", "NOT LINKED");
      row.append(identity, state);
      list.append(row);
    });
  }

  function renderFriends(rows, profiles, userId, presenceRows = [], blocks = []) {
    const list = $("#friends-list");
    list.replaceChildren();
    if (!rows.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = copy("Henüz arkadaşın yok. OCH- oyuncu kimliğiyle arkadaş ekleyebilirsin.", "You have no friends yet. Add players using their OCH- ID.");
      list.append(empty);
    }
    const byId = new Map(profiles.map((profile) => [profile.user_id, profile]));
    rows.forEach((relation) => {
      const incoming = relation.addressee_id === userId && relation.status === "pending";
      const otherId = relation.requester_id === userId ? relation.addressee_id : relation.requester_id;
      const profile = byId.get(otherId);
      const row = document.createElement("article");
      row.className = "friend-row";
      row.dataset.playerUserId = otherId;
      row.dataset.presenceEnabled = String(profile?.show_presence === true);
      const identity = document.createElement("div");
      identity.className = "friend-identity";
      const name = document.createElement("strong");
      name.textContent = profile?.display_name || copy("Oyuncu", "Player");
      const id = document.createElement("small");
      id.textContent = profile?.player_id || "OCH-";
      identity.append(name, id);
      if (profile?.username) { const handle = document.createElement("small"); handle.className = "friend-handle"; handle.textContent = "@" + profile.username; identity.append(handle); }
      if (profile?.country_code) { const country = document.createElement("small"); country.className = "friend-country"; country.textContent = profile.country_code; identity.append(country); }
      const presence = presenceRows.find(item => item.user_id === otherId && Date.now() - new Date(item.last_seen_at).getTime() < 120000);
      if (profile?.show_presence === true) {
        const online = Boolean(presence), dot = document.createElement("span");
        dot.className = "id-presence-dot " + (online ? "is-online" : "is-offline");
        dot.setAttribute("aria-label", online ? copy("Çevrimiçi", "Online") : copy("Çevrimdışı", "Offline"));
        identity.append(dot);
      }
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
      if (blocks !== null && !blocks.some(block => block.blocked_id === otherId)) actions.append(makeActionButton("block", otherId, copy("Engelle", "Block")));
      row.append(identity, state, actions);
      list.append(row);
    });
    if (blocks?.length) {
      const heading = document.createElement("h4"); heading.textContent = copy("Engellenen oyuncular", "Blocked players"); list.append(heading);
      blocks.forEach(block => { const row = document.createElement("div"); row.className = "friend-row id-blocked-row"; const label = document.createElement("span"); label.textContent = copy("Engellenen oyuncu", "Blocked player"); row.append(label, makeActionButton("unblock", block.blocked_id, copy("Engeli kaldır", "Unblock"))); list.append(row); });
    }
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
    if (!user) { finishAccountLoading(); return; }
    const assurance = await client.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance.error) { setStatus("#auth-status", "Hesap güvenlik seviyesi doğrulanamadı. Giriş durduruldu.", "Could not verify account security level. Sign-in paused."); finishAccountLoading(); return; }
    if (assurance.data.nextLevel === "aal2" && assurance.data.currentLevel !== "aal2") { await beginLoginMfa(user); finishAccountLoading(); return; }
    if (activeUserId === user.id && !force) return;
    activeUserId = user.id;
    currentUser = user;
    $("#auth-panel").hidden = true;
    $("#passport-panel").hidden = false;
    const usernameAuth = user.app_metadata?.auth_mode === "ochre_username_password";
    const syntheticEmail = user.app_metadata?.email_is_synthetic === true;
    $("#account-email").textContent = syntheticEmail ? copy("E-posta kullanılmıyor", "No email used") : user.email || "";
    $("#account-email").hidden = syntheticEmail || !user.email;
    $("#email-change-form").hidden = syntheticEmail;
    $("#claim-account-form").hidden = usernameAuth;
    $("#game-password-form").hidden = !usernameAuth;
    $("#recovery-code-panel").hidden = !usernameAuth;
    setStatus("#dashboard-status", "Oyuncu profilin yükleniyor…", "Loading your player profile…");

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
      finishAccountLoading();
      return;
    }

    const profile = profileResult.data;
    const [profileExtrasResult, securityEventsResult, cloudUsageResult, blocksResult] = await Promise.all([
      client.from("ochre_profiles").select("username,avatar_key,country_code,bio,profile_visibility,show_presence,show_game_activity,show_achievements,allow_friend_requests").eq("user_id", user.id).maybeSingle(),
      client.from("ochre_security_events").select("id,event_type,summary,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(12),
      client.from("ochre_cloud_usage").select("save_count,used_bytes,quota_bytes").maybeSingle(),
      client.from("ochre_player_blocks").select("id,blocked_id,created_at").eq("blocker_id", user.id).order("created_at", { ascending: false })
    ]);
    const profileExtras = profileExtrasResult.error ? {} : (profileExtrasResult.data || {});
    window.ochreIDProfile = { ...profile, ...profileExtras };
    window.ochreIDSecurityEvents = securityEventsResult.error ? null : (securityEventsResult.data || []);
    window.ochreIDCloudUsage = cloudUsageResult.error ? null : cloudUsageResult.data;
    window.ochreIDBlocks = blocksResult.error ? null : (blocksResult.data || []);
    window.dispatchEvent(new CustomEvent("ochre-profile-ready", { detail: { profile: window.ochreIDProfile } }));
    $("#player-id").textContent = profile.player_id;
    $("#display-name").value = profile.display_name || "";
    const passportName = profile.display_name || copy("Oyuncu", "Player");
    $("#passport-player-name").textContent = passportName;
    $("#passport-player-avatar").textContent = initialsFor(passportName) || "O";

    const [gamesResult, savesResult, entitlementsResult, friendsResult, sessionsResult, catalogueResult, unlocksResult, statsResult, platformAccountsResult] = await Promise.all([
      client.from("ochre_game_catalog").select("game_id,title,status,platforms").order("title"),
      client.from("ochre_cloud_saves").select("id,game_id,slot_key,revision,updated_at").eq("user_id", user.id).order("updated_at", { ascending: false }),
      client.from("ochre_entitlements").select("game_id,platform,status,granted_at,expires_at").eq("user_id", user.id).order("granted_at", { ascending: false }),
      client.from("ochre_friends").select("id,requester_id,addressee_id,status,created_at").or("requester_id.eq." + user.id + ",addressee_id.eq." + user.id).order("created_at", { ascending: false }),
      client.from("ochre_game_sessions").select("game_id,platform,started_at,ended_at,duration_seconds").eq("user_id", user.id).order("started_at", { ascending: false }).limit(10),
      client.from("ochre_achievements").select("game_id,achievement_key,title,description,title_en,description_en,points,is_secret,is_active").eq("is_active", true).order("game_id"),
      client.from("ochre_user_achievements").select("game_id,achievement_key,verification_status,unlocked_at").eq("user_id", user.id).order("unlocked_at", { ascending: false }),
      client.from("ochre_player_stats").select("games_played,total_playtime_seconds,session_count,last_played_at,achievements_unlocked,reported_xp,reported_level").eq("user_id", user.id).maybeSingle(),
      client.from("ochre_platform_accounts").select("platform,platform_account_id,linked_at,last_verified_at").eq("user_id", user.id).order("linked_at", { ascending: false })
    ]);
    if ([gamesResult,savesResult,entitlementsResult,friendsResult,sessionsResult,catalogueResult,unlocksResult,statsResult,platformAccountsResult].some((result) => result.error)) {
      setStatus("#dashboard-status", "Oyuncu ağı verileri alınamadı. Veritabanı izinlerini kontrol etmek gerekiyor.", "Could not load player-network data. Database permissions need to be checked.");
      finishAccountLoading();
      return;
    }

    const games = gamesResult.data || [];
    const saves = savesResult.data || [];
    const friends = friendsResult.data || [];
    const friendIds = [...new Set(friends.flatMap((row) => [row.requester_id, row.addressee_id]).filter((id) => id !== user.id))];
    const acceptedFriendIds = [...new Set(friends.filter(row => row.status === "accepted").flatMap(row => [row.requester_id, row.addressee_id]).filter(id => id !== user.id))];
    const presenceEnabled = profileExtras.show_presence === true && profileExtras.profile_visibility !== "private";
    if (presenceEnabled) await client.from("ochre_player_presence").upsert({ user_id: user.id, last_seen_at: new Date().toISOString() }, { onConflict: "user_id" });
    else await client.from("ochre_player_presence").delete().eq("user_id", user.id);
    const presenceResult = acceptedFriendIds.length
      ? await client.from("ochre_player_presence").select("user_id,last_seen_at").in("user_id", acceptedFriendIds)
      : { data: [], error: null };
    const presenceRows = presenceResult.error ? [] : (presenceResult.data || []);
    window.ochreIDPresence = presenceRows;
    window.ochreIDUserId = user.id;
    window.ochreIDFriendIds = acceptedFriendIds;
    if (!window.ochreIDPresencePoller) {
      window.ochreIDPresencePoller = window.setInterval(async () => {
        if (document.visibilityState !== "visible" || !window.ochreIDClient || !window.ochreIDFriendIds?.length) return;
        const latest = await window.ochreIDClient.from("ochre_player_presence").select("user_id,last_seen_at").in("user_id", window.ochreIDFriendIds);
        if (latest.error) return;
        const now = Date.now(), onlineIds = new Set((latest.data || []).filter(item => now - new Date(item.last_seen_at).getTime() < 120000).map(item => item.user_id));
        document.querySelectorAll(".friend-row[data-player-user-id]").forEach(row => {
          if (row.dataset.presenceEnabled !== "true") return;
          const dot = row.querySelector(".id-presence-dot");
          if (!dot) return;
          const online = onlineIds.has(row.dataset.playerUserId);
          dot.classList.toggle("is-online", online); dot.classList.toggle("is-offline", !online);
          dot.setAttribute("aria-label", online ? "Çevrimiçi" : "Çevrimdışı");
        });
      }, 45000);
    }
    if (presenceEnabled && !window.ochreIDPresenceTimer) {
      window.ochreIDPresenceTimer = window.setInterval(async () => {
        if (document.visibilityState !== "visible" || !window.ochreIDClient || !window.ochreIDUserId) return;
        if (window.ochreIDProfile?.show_presence !== true) return;
        await window.ochreIDClient.from("ochre_player_presence").upsert({ user_id: window.ochreIDUserId, last_seen_at: new Date().toISOString() }, { onConflict: "user_id" });
      }, 45000);
    }
    let friendProfiles = [];
    if (friendIds.length) {
      let profilesResult = await client.from("ochre_player_directory").select("user_id,player_id,display_name,username,avatar_key,country_code,show_presence").in("user_id", friendIds);
      if (profilesResult.error) profilesResult = await client.from("ochre_profiles").select("user_id,player_id,display_name").in("user_id", friendIds);
      if (!profilesResult.error) friendProfiles = profilesResult.data || [];
    }

    renderGames(games, saves);
    renderSaves(saves, games);
    renderPlatformAccounts(platformAccountsResult.data || []);
    await refreshMfaStatus();
    renderEntitlements(entitlementsResult.data || [], games);
    renderFriends(friends, friendProfiles, user.id, presenceRows, window.ochreIDBlocks);
    renderAchievements(unlocksResult.data || [], catalogueResult.data || [], games);
    renderActivity(sessionsResult.data || [], games, statsResult.data || null);
    setAuthStep(3);
    setStatus("#dashboard-status", "Ochre ID oyuncu ağına bağlandı.", "Connected to the Ochre ID player network.");
    finishAccountLoading();
  }

  async function refreshPassport() {
    if (currentUser) await loadPassport(currentUser, true);
  }

  document.addEventListener("ochre-language-change", (event) => { setLanguage(event.detail?.lang || "tr"); updatePasswordStrength(); });

  document.querySelectorAll("[data-auth-mode]").forEach((button) => button.addEventListener("click", () => {
    setAuthMode(button.dataset.authMode);
    $("#auth-status").textContent = "";
  }));

  $("#auth-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = normalizeUsername($("#auth-username").value);
    const password = $("#auth-password").value;
    if (!username) {
      setStatus("#auth-status", authErrorText("invalid_username"), authErrorText("invalid_username"));
      return;
    }
    if (authMode === "signup" && !validateNewPassword(password)) {
      setStatus("#auth-status", authErrorText("password_policy"), authErrorText("password_policy"));
      return;
    }
    if (authMode === "login" && !validatePassword(password)) {
      setStatus("#auth-status", authErrorText("invalid_credentials"), authErrorText("invalid_credentials"));
      return;
    }
    if (authMode === "signup" && password !== $("#auth-password-confirm").value) {
      setStatus("#auth-status", "Parolalar eşleşmiyor.", "Passwords do not match.");
      return;
    }
    const displayName = $("#auth-display-name").value.trim();
    if (authMode === "signup" && displayName && (displayName.length < 2 || displayName.length > 24)) {
      setStatus("#auth-status", "Görünen ad 2–24 karakter olmalı.", "Display name must be 2–24 characters.");
      return;
    }
    const button = $("#auth-submit");
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    setStatus("#auth-status", authMode === "signup" ? "Parola güvenlik denetimi ve hesap oluşturma başlatıldı…" : "Ochre ID oturumu açılıyor…", authMode === "signup" ? "Password screening and account creation started…" : "Signing in to Ochre ID…");
    try {
      const result = authMode === "signup"
        ? await invokeAuth("register", { username, password, display_name: displayName || username })
        : await invokeAuth("login", { username, password });
      const { data, error } = result;
      if (error) throw new Error(await authErrorCode(error));
      if (!data?.session?.access_token) {
        setAuthMode("login");
        setStatus("#auth-status", "Hesabın oluşturuldu. Şimdi kullanıcı adın ve parolanla giriş yap.", "Your account was created. Sign in with your username and password.");
        return;
      }
      await applyAuthSession(data.session);
      if (authMode === "signup") {
        await issueInitialRecoveryCodes();
        setStatus("#dashboard-status", "Ochre ID hesabın oluşturuldu. Kurtarma kodlarını güvenli bir yere kaydet.", "Your Ochre ID account was created. Store your recovery codes safely.");
      } else {
        setStatus("#dashboard-status", "Ochre ID oturumu açıldı.", "Signed in to Ochre ID.");
      }
    } catch (error) {
      const code = error?.message || "service_unavailable";
      const message = authErrorText(code);
      if (currentUser) setStatus("#recovery-codes-status", message, message);
      else setStatus("#auth-status", message, message);
    } finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
      $("#auth-submit-label").textContent = copy(authMode === "signup" ? "Ücretsiz hesap oluştur" : "Giriş yap", authMode === "signup" ? "Create free account" : "Sign in");
    }
  });

  $("#reset-password").addEventListener("click", () => {
    $("#auth-form").hidden = true;
    $("#auth-mode-switch").hidden = true;
    $("#legacy-form").hidden = true;
    $("#recovery-form").hidden = false;
    $("#reset-password").hidden = true;
    $("#legacy-login-link").hidden = true;
    setStatus("#auth-status", "Kullanıcı adını, tek kullanımlık kurtarma kodunu ve yeni parolanı gir.", "Enter your username, one-time recovery code and new password.");
  });

  $("#recovery-back").addEventListener("click", () => {
    $("#recovery-form").reset();
    setAuthMode("login");
  });

  $("#recovery-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const username = normalizeUsername($("#recovery-username").value);
    const recoveryCode = normalizeRecoveryCode($("#recovery-code").value);
    const password = $("#recovery-password").value;
    const confirmation = $("#recovery-password-confirm").value;
    if (!username || !isRecoveryCode(recoveryCode)) {
      setStatus("#auth-status", authErrorText("recovery_invalid"), authErrorText("recovery_invalid"));
      return;
    }
    if (!validateNewPassword(password)) {
      setStatus("#auth-status", authErrorText("password_policy"), authErrorText("password_policy"));
      return;
    }
    if (password !== confirmation) {
      setStatus("#auth-status", "Parolalar eşleşmiyor.", "Passwords do not match.");
      return;
    }
    const button = $("#recovery-submit"), idleText = button.textContent;
    button.disabled = true;
    try {
      const { data, error } = await invokeAuth("recover", { username, recovery_code: recoveryCode, new_password: password });
      if (error) throw new Error(await authErrorCode(error));
      if (data?.session) await applyAuthSession(data.session);
      setStatus("#dashboard-status", "Parolan yenilendi. Kullanılan kurtarma kodu artık geçersiz.", "Your password was reset. The recovery code is now invalid.");
    } catch (error) {
      const code = error?.message || "service_unavailable";
      setStatus("#auth-status", authErrorText(code), authErrorText(code));
    } finally {
      button.disabled = false;
      button.textContent = idleText;
    }
  });

  $("#legacy-login-link").addEventListener("click", () => {
    $("#auth-form").hidden = true;
    $("#auth-mode-switch").hidden = true;
    $("#recovery-form").hidden = true;
    $("#legacy-form").hidden = false;
    $("#reset-password").hidden = true;
    $("#legacy-login-link").hidden = true;
    setStatus("#auth-status", "Mevcut e-posta hesabının adresi ve parolasıyla giriş yap.", "Sign in with the email and password of your existing account.");
  });

  $("#legacy-back").addEventListener("click", () => {
    $("#legacy-form").reset();
    setAuthMode("login");
  });

  $("#legacy-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = $("#legacy-email").value.trim();
    const password = $("#legacy-password").value;
    if (!email || !password) {
      setStatus("#auth-status", "Mevcut e-posta ve parolanı gir.", "Enter your existing email and password.");
      return;
    }
    const button = $("#legacy-submit"), idleText = button.textContent;
    button.disabled = true;
    try {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error || !data.session?.user) throw new Error("invalid_credentials");
      await loadPassport(data.session.user, true);
      setStatus("#dashboard-status", "Eski hesabına giriş yaptın. Güvenlik bölümünden Ochre ID kullanıcı adına geçebilirsin.", "You signed in to your legacy account. Upgrade it to an Ochre ID username in Security.");
    } catch (error) {
      const code = error?.message || "invalid_credentials";
      setStatus("#auth-status", authErrorText(code), authErrorText(code));
    } finally {
      button.disabled = false;
      button.textContent = idleText;
    }
  });

  $("#email-change-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return showSignedOut();
    const email = $("#new-email").value.trim().toLowerCase();
    if (!email || email === String(currentUser.email || "").toLowerCase()) {
      setStatus("#email-status", "Mevcut adresinden farklı, geçerli bir e-posta gir.", "Enter a valid email different from your current address.");
      return;
    }
    const button = $("#email-change-form button[type='submit']");
    button.disabled = true;
    const redirectTo = new URL("/account/", window.location.origin).toString();
    const { error } = await client.auth.updateUser({ email }, { emailRedirectTo: redirectTo });
    button.disabled = false;
    if (error) {
      setStatus("#email-status", "E-posta değişikliği başlatılamadı. Adresi kontrol edip tekrar dene.", "Could not start the email change. Check the address and try again.");
      return;
    }
    $("#email-change-form").reset();
    setStatus("#email-status", "Doğrulama e-postaları gönderildi. Yeni adresini doğrulayana kadar mevcut e-posta adresin geçerlidir.", "Verification emails were sent. Your current email remains active until the new address is confirmed.");
  });

  $("#sign-out-others").addEventListener("click", async () => {
    const button = $("#sign-out-others");
    button.disabled = true;
    const { error } = await client.auth.signOut({ scope: "others" });
    button.disabled = false;
    setStatus("#sessions-status", error
      ? "Diğer oturumlar kapatılamadı. Daha sonra tekrar dene."
      : "Diğer cihazlardaki oturumlar kapatıldı. Bu cihazdaki oturumun açık.",
      error
      ? "Could not revoke other sessions. Try again later."
      : "Other device sessions were revoked. This device remains signed in.");
  });

  $("#copy-player-id").addEventListener("click", async () => {
    const playerId = $("#player-id").textContent.trim();
    if (!playerId || playerId === "OCH-") return;
    try {
      await navigator.clipboard.writeText(playerId);
      $("#copy-player-id").textContent = copy("Kopyalandı", "Copied");
    } catch (_) {
      setStatus("#dashboard-status", "Oyuncu ID'si kopyalanamadı. Kimliği seçerek kopyalayabilirsin.", "Could not copy the player ID. Select it and copy manually.");
    }
  });

  $("#saves-list").addEventListener("click", async (event) => {
    const button = event.target.closest("[data-friend-action='delete-save']");
    if (!button || !currentUser) return;
    if (!window.confirm(copy("Bu bulut kaydını silmek istediğine emin misin? Bu işlem geri alınamaz.", "Delete this cloud save? This cannot be undone."))) return;
    button.disabled = true;
    const { error } = await client.from("ochre_cloud_saves").delete().eq("id", button.dataset.friendId).eq("user_id", currentUser.id);
    if (error) {
      button.disabled = false;
      setStatus("#dashboard-status", "Bulut kaydı silinemedi.", "Cloud save could not be deleted.");
      return;
    }
    await refreshPassport();
  });

  $("#export-data").addEventListener("click", async () => {
    if (!currentUser) return showSignedOut();
    const button = $("#export-data");
    button.disabled = true;
    setStatus("#export-status", "Hesap verilerin hazırlanıyor…", "Preparing your account data…");
    const [profile, saves, friends, entitlements, sessions, achievements, platformAccounts, stats, blocks, securityEvents, cloudUsage] = await Promise.all([
      client.from("ochre_profiles").select("*").eq("user_id", currentUser.id).maybeSingle(),
      client.from("ochre_cloud_saves").select("*").eq("user_id", currentUser.id),
      client.from("ochre_friends").select("*").or("requester_id.eq." + currentUser.id + ",addressee_id.eq." + currentUser.id),
      client.from("ochre_entitlements").select("*").eq("user_id", currentUser.id),
      client.from("ochre_game_sessions").select("*").eq("user_id", currentUser.id),
      client.from("ochre_user_achievements").select("*").eq("user_id", currentUser.id),
      client.from("ochre_platform_accounts").select("platform,platform_account_id,linked_at,last_verified_at").eq("user_id", currentUser.id),
      client.from("ochre_player_stats").select("*").eq("user_id", currentUser.id).maybeSingle(),
      client.from("ochre_player_blocks").select("blocked_id,created_at").eq("blocker_id", currentUser.id),
      client.from("ochre_security_events").select("event_type,summary,created_at").eq("user_id", currentUser.id).order("created_at", { ascending: false }),
      client.from("ochre_cloud_usage").select("save_count,used_bytes,quota_bytes").maybeSingle()
    ]);
    const results = [profile,saves,friends,entitlements,sessions,achievements,platformAccounts,stats];
    if (results.some((result) => result.error)) {
      button.disabled = false;
      setStatus("#export-status", "Veri dışa aktarılamadı. Daha sonra tekrar dene.", "Could not export your data. Try again later.");
      return;
    }
    const payload = {
      exported_at: new Date().toISOString(),
      account: { id: currentUser.id, email: currentUser.app_metadata?.email_is_synthetic ? null : currentUser.email, created_at: currentUser.created_at },
      profile: profile.data,
      cloud_saves: saves.data || [],
      friends: friends.data || [],
      game_entitlements: entitlements.data || [],
      game_sessions: sessions.data || [],
      achievements: achievements.data || [],
      connected_platforms: platformAccounts.data || [],
      player_stats: stats.data,
      blocked_players: blocks.error ? [] : (blocks.data || []),
      security_events: securityEvents.error ? [] : (securityEvents.data || []),
      cloud_usage: cloudUsage.error ? null : cloudUsage.data
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ochre-id-data-" + new Date().toISOString().slice(0,10) + ".json";
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    button.disabled = false;
    setStatus("#export-status", "Hesap verilerin indirildi.", "Your account data has been exported.");
  });


  $("#mfa-enroll").addEventListener("click", async () => {
    if (!currentUser) return showSignedOut();
    const button = $("#mfa-enroll"); button.disabled = true;
    const { data: existing, error: listError } = await client.auth.mfa.listFactors();
    if (listError) { button.disabled = false; setStatus("#mfa-status", "Mevcut güvenlik faktörleri kontrol edilemedi.", "Could not inspect existing security factors."); return; }
    for (const factor of (existing.totp || []).filter((item) => item.status === "unverified")) {
      const cleanup = await client.auth.mfa.unenroll({ factorId: factor.id });
      if (cleanup.error) { button.disabled = false; setStatus("#mfa-status", "Önceki tamamlanmamış kurulum temizlenemedi.", "Could not clean up a previous incomplete setup."); return; }
    }
    const { data, error } = await client.auth.mfa.enroll({ factorType: "totp", friendlyName: "Ochre ID authenticator" });
    button.disabled = false;
    if (error || !data?.id || !data?.totp?.qr_code || !data?.totp?.secret) { setStatus("#mfa-status", "Doğrulama uygulaması kurulumu başlatılamadı.", "Could not start authenticator setup."); return; }
    mfaEnrollFactorId = data.id;
    $("#mfa-qr").src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(data.totp.qr_code);
    $("#mfa-secret").textContent = data.totp.secret; $("#mfa-setup").hidden = false; $("#mfa-enroll-code").focus();
    setStatus("#mfa-status", "QR kodunu tara ve 6 haneli kodu gir.", "Scan the QR code and enter the 6-digit code.");
  });

  $("#mfa-enroll-form").addEventListener("submit", async (event) => {
    event.preventDefault(); if (!mfaEnrollFactorId || !currentUser) return;
    const code = $("#mfa-enroll-code").value.trim();
    if (!/^[0-9]{6}$/.test(code)) { setStatus("#mfa-status", "6 haneli kodu gir.", "Enter the 6-digit code."); return; }
    const button = $("#mfa-enroll-form button[type='submit']"); button.disabled = true;
    const challenge = await client.auth.mfa.challenge({ factorId: mfaEnrollFactorId });
    if (challenge.error) { button.disabled = false; setStatus("#mfa-status", "Doğrulama isteği oluşturulamadı.", "Could not create verification challenge."); return; }
    const verify = await client.auth.mfa.verify({ factorId: mfaEnrollFactorId, challengeId: challenge.data.id, code });
    button.disabled = false;
    if (verify.error) { setStatus("#mfa-status", "Kod doğrulanamadı. Uygulamadaki güncel kodu kontrol et.", "Code not verified. Check the current code in your app."); return; }
    mfaEnrollFactorId = null; $("#mfa-setup").hidden = true; $("#mfa-enroll-form").reset();
    await invokeAuth("record_mfa_event", { event_type: "mfa_enabled" }, true);
    await refreshMfaStatus(); await loadPassport(currentUser, true);
    setStatus("#mfa-status", "İki adımlı doğrulama etkin. Diğer cihazlardaki oturumlar güvenlik nedeniyle kapatıldı.", "Two-factor authentication enabled. Other device sessions were signed out for security.");
  });

  $("#mfa-remove").addEventListener("click", async () => {
    if (!currentUser || !window.confirm(copy("İki adımlı doğrulamayı kapatmak istiyor musun? Hesabının güvenliği azalır.", "Disable two-factor authentication? This reduces account security."))) return;
    const { data, error } = await client.auth.mfa.listFactors();
    if (error) { setStatus("#mfa-status", "Güvenlik yöntemi listelenemedi.", "Could not list security factors."); return; }
    const factor = (data.totp || []).find((item) => item.status === "verified");
    if (!factor) return refreshMfaStatus();
    const assurance = await client.auth.mfa.getAuthenticatorAssuranceLevel();
    if (assurance.error) { setStatus("#mfa-status", "Güvenlik seviyesi doğrulanamadı.", "Could not verify the security level."); return; }
    if (assurance.data.currentLevel !== "aal2") { await beginLoginMfa(currentUser); setStatus("#auth-status", "Güvenlik yöntemini kapatmak için önce doğrulama kodunu tamamla; ardından bu bölüme dön.", "Verify your authenticator first, then return here to disable it."); return; }
    const result = await client.auth.mfa.unenroll({ factorId: factor.id });
    if (result.error) { setStatus("#mfa-status", "İki adımlı doğrulama kapatılamadı.", "Could not disable two-factor authentication."); return; }
    await client.auth.refreshSession(); await invokeAuth("record_mfa_event", { event_type: "mfa_disabled" }, true); await refreshMfaStatus();
    setStatus("#mfa-status", "İki adımlı doğrulama kapatıldı.", "Two-factor authentication disabled.");
  });

  $("#mfa-login-form").addEventListener("submit", async (event) => {
    event.preventDefault(); if (!loginChallengeFactorId || !loginChallengeId) return;
    const code = $("#mfa-login-code").value.trim();
    if (!/^[0-9]{6}$/.test(code)) { setStatus("#auth-status", "6 haneli doğrulama kodunu gir.", "Enter the 6-digit verification code."); return; }
    const button = $("#mfa-login-form button[type='submit']"); button.disabled = true;
    const { error } = await client.auth.mfa.verify({ factorId: loginChallengeFactorId, challengeId: loginChallengeId, code });
    button.disabled = false;
    if (error) { setStatus("#auth-status", "Kod geçersiz veya süresi dolmuş. Güncel kodu gir.", "Code is invalid or expired. Enter the current code."); return; }
    mfaChallengePending = false; loginChallengeFactorId = null; loginChallengeId = null;
    $("#mfa-login-form").hidden = true; $("#mfa-login-code").disabled = false; $("#mfa-login-form button[type='submit']").disabled = false; $("#auth-form").hidden = false; $("#reset-password").hidden = false;
    const { data } = await client.auth.getSession(); if (data.session?.user) await loadPassport(data.session.user, true);
  });

  $("#mfa-login-cancel").addEventListener("click", async () => { await client.auth.signOut({ scope: "local" }); showSignedOut(); });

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

  const passwordInput = $("#game-password");
  const passwordStrength = $("#password-strength");
  const passwordRuleChecks = [
    ["length", value => Array.from(value).length >= 12],
    ["lowercase", value => /\p{Ll}/u.test(value)],
    ["uppercase", value => /\p{Lu}/u.test(value)],
    ["number", value => /\p{N}/u.test(value)],
    ["symbol", value => /[^\p{L}\p{N}\s]/u.test(value)]
  ];
  function updatePasswordStrength() {
    if (!passwordInput || !passwordStrength) return;
    const value = passwordInput.value;
    const result = getPasswordStrength(value);
    const labels = { weak: copy("Zayıf", "Weak"), fair: copy("Orta", "Fair"), good: copy("İyi", "Good"), strong: copy("Güçlü", "Strong") };
    $("#password-strength-label").textContent = copy("Parola gücü: ", "Password strength: ") + labels[result.label];
    $("#password-strength-value").textContent = result.score + "/4";
    passwordStrength.dataset.strength = result.label;
    passwordStrength.setAttribute("aria-valuenow", String(result.score));
    passwordStrength.querySelector(".password-strength-fill").style.transform = "scaleX(" + (result.score / 4) + ")";
    passwordRuleChecks.forEach(([key, check]) => {
      const item = document.querySelector('[data-password-rule="' + key + '"]');
      const passed = check(value);
      item?.classList.toggle("is-met", passed);
      const mark = item?.querySelector("span");
      if (mark) mark.textContent = passed ? "✓" : "○";
    });
    document.querySelectorAll("[data-password-toggle]").forEach(button => {
      const input = document.getElementById(button.dataset.passwordTarget);
      const visible = input?.type === "text";
      button.setAttribute("aria-label", visible ? copy("Parolayı gizle", "Hide password") : copy("Parolayı göster", "Show password"));
    });
  }
  document.querySelectorAll("[data-password-toggle]").forEach(button => {
    button.addEventListener("click", () => {
      const input = document.getElementById(button.dataset.passwordTarget);
      if (!input) return;
      const visible = input.type === "password";
      input.type = visible ? "text" : "password";
      button.setAttribute("aria-pressed", String(visible));
      button.setAttribute("aria-label", visible ? copy("Parolayı gizle", "Hide password") : copy("Parolayı göster", "Show password"));
      button.classList.toggle("is-visible", visible);
    });
  });
  passwordInput?.addEventListener("input", updatePasswordStrength);
  updatePasswordStrength();

  $("#claim-account-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentUser) return showSignedOut();
    const username = normalizeUsername($("#claim-username").value);
    const password = $("#claim-password").value;
    const confirmation = $("#claim-password-confirm").value;
    if (!username) {
      setStatus("#claim-status", authErrorText("invalid_username"), authErrorText("invalid_username"));
      return;
    }
    if (!validateNewPassword(password)) {
      setStatus("#claim-status", authErrorText("password_policy"), authErrorText("password_policy"));
      return;
    }
    if (password !== confirmation) {
      setStatus("#claim-status", "Parolalar eşleşmiyor.", "Passwords do not match.");
      return;
    }
    const button = $("#claim-account-form button[type=submit]");
    button.disabled = true;
    try {
      const { error } = await invokeAuth("claim", { username, password }, true);
      if (error) throw new Error(await authErrorCode(error));
      const { data, error: refreshError } = await client.auth.refreshSession();
      if (refreshError || !data.session?.user) throw new Error("service_unavailable");
      await loadPassport(data.session.user, true);
      await issueInitialRecoveryCodes();
      setStatus("#claim-status", "Eski hesabın aynı oyuncu kimliği korunarak Ochre ID'ye yükseltildi.", "Your existing account was upgraded to Ochre ID without changing its player identity.");
    } catch (error) {
      const code = error?.message || "service_unavailable";
      const message = authErrorText(code);
      if (currentUser?.app_metadata?.auth_mode === "ochre_username_password") setStatus("#recovery-codes-status", message, message);
      else setStatus("#claim-status", message, message);
    } finally {
      button.disabled = false;
    }
  });

  $("#recovery-codes-generate").addEventListener("click", async () => {
    const button = $("#recovery-codes-generate");
    button.disabled = true;
    try { await issueInitialRecoveryCodes(); }
    catch (error) {
      const code = error?.message || "service_unavailable";
      setStatus("#recovery-codes-status", authErrorText(code), authErrorText(code));
    } finally { button.disabled = false; }
  });

  $("#recovery-codes-copy").addEventListener("click", async () => {
    if (recoveryCodes.length !== 10) return;
    try {
      await navigator.clipboard.writeText(recoveryCodes.join("\n"));
      setStatus("#recovery-codes-status", "Kurtarma kodları kopyalandı. Güvenli bir yere kaydet.", "Recovery codes copied. Store them securely.");
    } catch (_) {
      setStatus("#recovery-codes-status", "Kodlar kopyalanamadı. Ekrandaki kodları güvenli bir yere kaydet.", "Could not copy the codes. Save the codes shown on screen securely.");
    }
  });

  $("#recovery-codes-download").addEventListener("click", () => {
    if (recoveryCodes.length !== 10) return;
    const blob = new Blob([recoveryCodes.join("\n") + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ochre-id-recovery-codes.txt";
    link.click();
    URL.revokeObjectURL(url);
    setStatus("#recovery-codes-status", "Kurtarma kodları dosyaya kaydedildi. Dosyayı herkese açık alanlarda tutma.", "Recovery codes saved to a file. Do not store the file in a public location.");
  });

  $("#game-password-form").addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = $("#game-password").value;
    const confirmation = $("#game-password-confirm").value;
    if (password.length < 12 || password.length > 72) {
      setStatus("#password-status", "Ochre ID parolası 12–72 karakter olmalı.", "Ochre ID password must be 12–72 characters.");
      return;
    }
    if (getPasswordStrength(password).score < 4) {
      setStatus("#password-status", "Güçlü parola için tüm gereksinimleri karşıla.", "Meet all password requirements to continue.");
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
    const { error } = await invokeAuth("change_password", { new_password: password }, true);
    if (error) {
      let reason = error.message || "";
      if (error.context && typeof error.context.clone === "function") {
        try { reason = (await error.context.clone().json()).error || reason; } catch (_) {}
      }
      if (reason === "password_compromised") {
        setStatus("#password-status", "Bu parola bilinen veri sızıntılarında bulundu. Farklı bir parola seç.", "This password appears in known data breaches. Choose a different password.");
      } else if (reason === "password_check_unavailable") {
        setStatus("#password-status", "Parola güvenlik denetimi şu anda yapılamıyor. Daha sonra tekrar dene.", "The password safety check is temporarily unavailable. Try again later.");
      } else if (reason === "session_required") {
        setStatus("#password-status", "Oturumun sona ermiş. Yeniden giriş yap.", "Your session has expired. Sign in again.");
      } else if (reason === "mfa_required" || reason === "mfa_status_unavailable") {
        setStatus("#password-status", authErrorText(reason), authErrorText(reason));
      } else {
        setStatus("#password-status", "Ochre ID parolası ayarlanamadı. Lütfen daha sonra tekrar dene.", "The Ochre ID password could not be set. Please try again later.");
      }
      return;
    }
    $("#game-password-form").reset();
    updatePasswordStrength();
    setStatus("#password-status", "Ochre ID parolan ayarlandı. Aynı giriş bilgileri ortak hesap sistemini kullanan oyunlarda geçerli olacak.", "Your Ochre ID password is set. The same credentials will work in games connected to the shared account system.");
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
    let targetResult = await client.from("ochre_player_directory")
      .select("user_id,player_id,display_name,username,avatar_key,country_code").eq("player_id", playerId).maybeSingle();
    if (targetResult.error) targetResult = await client.from("ochre_profiles").select("user_id,player_id,display_name").eq("player_id", playerId).maybeSingle();
    const { data: target, error: searchError } = targetResult;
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
    if (action === "block") {
      result = await client.from("ochre_player_blocks").insert({ blocker_id: currentUser.id, blocked_id: id });
      if (!result.error) await client.from("ochre_friends").delete().or("and(requester_id.eq." + currentUser.id + ",addressee_id.eq." + id + "),and(requester_id.eq." + id + ",addressee_id.eq." + currentUser.id + ")");
    } else if (action === "unblock") {
      result = await client.from("ochre_player_blocks").delete().eq("blocker_id", currentUser.id).eq("blocked_id", id);
    } else if (action === "accept" || action === "decline") {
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

  client.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
        $("#auth-panel").hidden = false;
      $("#passport-panel").hidden = true;
      setStatus("#auth-status", "E-posta bağlantısıyla parola sıfırlama artık desteklenmiyor. Giriş ekranından tek kullanımlık kurtarma kodu akışını kullan.", "Email-link password resets are no longer supported. Use the one-time recovery-code flow from the sign-in screen.");
      client.auth.signOut({ scope: "local" }).catch(() => {});
      return;
    }
    if (session?.user) window.setTimeout(() => loadPassport(session.user).catch(() => finishAccountLoading()), 0);
    else showSignedOut();
  });
  client.auth.getSession().then(async ({ data, error }) => {
    if (error) {
      setStatus("#auth-status", "Oturum bilgisi alınamadı. Sayfayı yenileyebilirsin.", "Could not read the session. You can refresh the page.");
      finishAccountLoading();
      return;
    }
    if (data.session?.user) await loadPassport(data.session.user);
    else showSignedOut();
  }).catch(() => {
    setStatus("#auth-status", "Oturum bilgisi alınamadı. Sayfayı yenileyebilirsin.", "Could not read the session. You can refresh the page.");
    finishAccountLoading();
  });

  $("#year").textContent = String(new Date().getFullYear());
  setLanguage(locale);
})();