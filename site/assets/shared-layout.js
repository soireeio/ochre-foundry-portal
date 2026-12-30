(() => {
  "use strict";
  const mount = document.getElementById("of-site-header");
  if (!mount || mount.dataset.mounted === "true") return;
  mount.dataset.mounted = "true";
  const icons = {
    studio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 20.5h17M5.5 20.5V8.2l6.5-4.7 6.5 4.7v12.3M9 20.5v-6h6v6M9 9.5h.01M15 9.5h.01" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    worlds: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m15.7 8.3-2.4 5-5 2.4 2.4-5 5-2.4Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
    journal: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.5h13v16H6a2.5 2.5 0 0 1 0-5h13M6 4.5a2.5 2.5 0 0 0-2.5 2.5v11A2.5 2.5 0 0 1 6 15.5M9 8h6m-6 4h7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    founder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.1 4.4 4.9.7-3.5 3.4.8 4.9-4.3-2.3-4.3 2.3.8-4.9L5 8.1l4.9-.7L12 3Z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M4 21c.8-2.6 3.4-4 8-4s7.2 1.4 8 4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    contact: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9l-5 3v-14Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 9h8m-8 4h5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    account: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 20c.8-3.4 3.3-5.1 7.5-5.1s6.7 1.7 7.5 5.1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M19.2 13.5a7.5 7.5 0 0 0 0-3l1.3-1-1.5-2.6-1.5.5a7.4 7.4 0 0 0-2.5-1.4L14.7 4h-3l-.4 2a7.4 7.4 0 0 0-2.5 1.4l-1.5-.5-1.5 2.6 1.3 1a7.5 7.5 0 0 0 0 3l-1.3 1 1.5 2.6 1.5-.5a7.4 7.4 0 0 0 2.5 1.4l.4 2h3l.4-2a7.4 7.4 0 0 0 2.5-1.4l1.5.5 1.5-2.6-1.3-1Z" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round"/></svg>'
  };
  const navItems = [
    { href: "/studio/", key: "studio", tr: "Stüdyo", en: "Studio", descTr: "Ochre Foundry'yi tanı", descEn: "Meet Ochre Foundry", icon: icons.studio },
    { href: "/games/", key: "worlds", tr: "Dünyalar", en: "Worlds", descTr: "Oyun evrenlerini keşfet", descEn: "Explore our game worlds", icon: icons.worlds },
    { href: "/devlog/", key: "journal", tr: "Geliştirme günlüğü", en: "Development log", descTr: "Yeni notlar ve ilerleme", descEn: "Notes and development updates", icon: icons.journal },
    { href: "/founder/", key: "founder", tr: "Kurucu", en: "Founder", descTr: "Kurucu ve yaratıcı yön", descEn: "Founder and creative direction", icon: icons.founder },
    { href: "/contact/", key: "contact", tr: "İletişim", en: "Contact", descTr: "Resmî kanallarımıza ulaş", descEn: "Find our official channels", icon: icons.contact }
  ];
  const accountCard = '<a class="of-menu-item of-mobile-account-link" href="/account/"><span class="of-menu-icon" aria-hidden="true">' + icons.account + '</span><span class="of-menu-copy"><strong data-tr="Oyuncu hesabı" data-en="Player account">Oyuncu hesabı</strong><small data-tr="Ochre ID hesabını yönet" data-en="Manage your Ochre ID">Ochre ID hesabını yönet</small></span><span class="of-menu-arrow" aria-hidden="true">↗</span></a>';
  const navMarkup = navItems.map((item) =>
    '<a class="of-menu-item" href="' + item.href + '" data-nav-key="' + item.key + '"><span class="of-menu-icon" aria-hidden="true">' + item.icon + '</span><span class="of-menu-copy"><strong data-tr="' + item.tr + '" data-en="' + item.en + '">' + item.tr + '</strong><small data-tr="' + item.descTr + '" data-en="' + item.descEn + '">' + item.descTr + '</small></span><span class="of-menu-arrow" aria-hidden="true">↗</span></a>'
  ).join("");
  const markup = [
    '<header class="of-global-header"><div class="of-global-head">',
    '<a class="of-brand" href="/" aria-label="Ochre Foundry — ana sayfa"><img class="of-brand-mark" src="/assets/ochre-wolf-crest.svg" alt="" aria-hidden="true" width="42" height="42" decoding="async"><span class="of-brand-copy"><strong class="of-brand-name">OCHRE FOUNDRY</strong><small class="of-brand-sub">INDEPENDENT GAME STUDIO</small></span></a>',
    '<nav class="of-global-nav" id="of-global-navigation" aria-label="Ana gezinme" data-aria-tr="Ana gezinme" data-aria-en="Primary navigation" aria-hidden="false">' + accountCard + navMarkup + '</nav>',
    '<div class="of-global-actions"><a class="of-account-link" href="/account/" data-nav-account><span class="of-account-icon" aria-hidden="true">' + icons.account + '</span><span data-tr="Oyuncu hesabı" data-en="Player account">Oyuncu hesabı</span></a>',
    '<button class="of-settings-trigger" type="button" data-settings-open aria-label="Ayarlar" data-aria-tr="Ayarlar" data-aria-en="Settings" aria-controls="of-settings-panel" aria-expanded="false">' + icons.settings + '<span class="of-sr-only" data-tr="Ayarlar" data-en="Settings">Ayarlar</span></button>',
    '<button class="of-menu-toggle" type="button" data-menu-toggle aria-label="Menüyü aç" data-aria-tr="Menüyü aç" data-aria-en="Open menu" aria-controls="of-global-navigation" aria-expanded="false"><span></span><span></span><span></span></button></div></div>',
    '<div class="of-nav-foot"><span>OCHRE FOUNDRY</span><span data-tr="Özgün dünyalar. Unutulmaz yolculuklar." data-en="Original worlds. Unforgettable journeys.">Özgün dünyalar. Unutulmaz yolculuklar.</span></div>',
    '<button class="of-settings-backdrop" type="button" data-settings-backdrop aria-label="Ayarları kapat" data-aria-tr="Ayarları kapat" data-aria-en="Close settings" hidden></button>',
    '<aside class="of-settings-panel" id="of-settings-panel" role="dialog" aria-modal="true" aria-labelledby="of-settings-title" aria-hidden="true" inert>',
    '<div class="of-settings-head"><div><span class="of-settings-kicker">OCHRE FOUNDRY / PREFERENCES</span><h2 id="of-settings-title" data-tr="Ayarlar" data-en="Settings">Ayarlar</h2></div><button class="of-settings-close" type="button" data-settings-close aria-label="Kapat" data-aria-tr="Kapat" data-aria-en="Close">×</button></div>',
    '<div class="of-settings-layout"><div class="of-settings-categories" role="tablist" aria-label="Ayar kategorileri" data-aria-tr="Ayar kategorileri" data-aria-en="Settings categories">',
    '<button class="of-settings-category is-active" type="button" role="tab" data-settings-tab="general" aria-controls="of-settings-page-general" aria-selected="true" data-tr="Genel" data-en="General">Genel</button>',
    '<button class="of-settings-category" type="button" role="tab" data-settings-tab="appearance" aria-controls="of-settings-page-appearance" aria-selected="false" data-tr="Görünüm" data-en="Appearance">Görünüm</button>',
    '<button class="of-settings-category" type="button" role="tab" data-settings-tab="accessibility" aria-controls="of-settings-page-accessibility" aria-selected="false" data-tr="Erişilebilirlik" data-en="Accessibility">Erişilebilirlik</button></div>',
    '<div class="of-settings-pages">',
    '<section class="of-settings-page" id="of-settings-page-general" data-settings-page="general" role="tabpanel"><span class="of-settings-overline" data-tr="TERCİHLER" data-en="PREFERENCES">TERCİHLER</span><h3 data-tr="Dil" data-en="Language">Dil</h3><p class="of-settings-description" data-tr="Sitenin görüntüleme dilini seç. Tercihin bu cihazda saklanır." data-en="Choose the display language for the site. Your preference is saved on this device.">Sitenin görüntüleme dilini seç. Tercihin bu cihazda saklanır.</p>',
    '<div class="of-language-options"><button class="of-language-option" type="button" data-set-language="tr" aria-pressed="true"><span class="of-language-name">Türkçe</span><span class="of-language-code">TR</span><span class="of-language-check" aria-hidden="true">✓</span></button><button class="of-language-option" type="button" data-set-language="en" aria-pressed="false"><span class="of-language-name">English</span><span class="of-language-code">EN</span><span class="of-language-check" aria-hidden="true">✓</span></button></div>',
    '<p class="of-settings-note" data-tr="Şu anda Türkçe ve İngilizce tam olarak destekleniyor. Yeni diller çevirileri hazır oldukça eklenecek." data-en="Turkish and English are currently fully supported. More languages will be added as translations are completed.">Şu anda Türkçe ve İngilizce tam olarak destekleniyor. Yeni diller çevirileri hazır oldukça eklenecek.</p></section>',
    '<section class="of-settings-page" id="of-settings-page-appearance" data-settings-page="appearance" role="tabpanel" hidden><span class="of-settings-overline" data-tr="GÖRÜNÜM" data-en="APPEARANCE">GÖRÜNÜM</span><h3 data-tr="Hareket efektleri" data-en="Motion effects">Hareket efektleri</h3><p class="of-settings-description" data-tr="Sayfa geçişleri ve kaydırma animasyonlarını azalt." data-en="Reduce page transitions and scroll animations.">Sayfa geçişleri ve kaydırma animasyonlarını azalt.</p>',
    '<label class="of-setting-row"><span><strong data-tr="Hareketi azalt" data-en="Reduce motion">Hareketi azalt</strong><small data-tr="Daha sakin geçişler ve animasyonlar kullan." data-en="Use calmer transitions and animations.">Daha sakin geçişler ve animasyonlar kullan.</small></span><span class="of-switch"><input type="checkbox" data-setting="reduce-motion"><span class="of-switch-track" aria-hidden="true"></span></span></label><p class="of-settings-note" data-tr="Koyu Ochre Foundry renk paleti tüm sayfalarda tutarlı kalır." data-en="The dark Ochre Foundry palette remains consistent across all pages.">Koyu Ochre Foundry renk paleti tüm sayfalarda tutarlı kalır.</p></section>',
    '<section class="of-settings-page" id="of-settings-page-accessibility" data-settings-page="accessibility" role="tabpanel" hidden><span class="of-settings-overline" data-tr="ERİŞİLEBİLİRLİK" data-en="ACCESSIBILITY">ERİŞİLEBİLİRLİK</span><h3 data-tr="Okuma tercihleri" data-en="Reading preferences">Okuma tercihleri</h3>',
    '<label class="of-setting-row"><span><strong data-tr="Büyük metin" data-en="Larger text">Büyük metin</strong><small data-tr="Gövde metinlerini biraz büyüt." data-en="Increase body text size slightly.">Gövde metinlerini biraz büyüt.</small></span><span class="of-switch"><input type="checkbox" data-setting="large-text"><span class="of-switch-track" aria-hidden="true"></span></span></label>',
    '<label class="of-setting-row"><span><strong data-tr="Yüksek kontrast" data-en="High contrast">Yüksek kontrast</strong><small data-tr="Metin ve kenarlık ayrımını güçlendir." data-en="Strengthen text and border contrast.">Metin ve kenarlık ayrımını güçlendir.</small></span><span class="of-switch"><input type="checkbox" data-setting="high-contrast"><span class="of-switch-track" aria-hidden="true"></span></span></label></section>',
    '</div></div><div class="of-settings-footer"><span>OCHRE FOUNDRY</span><span data-tr="Tercihler yalnızca bu cihazda saklanır." data-en="Preferences are stored on this device only.">Tercihler yalnızca bu cihazda saklanır.</span></div></aside></header>'
  ].join("");
  mount.innerHTML = markup;

  const nav = mount.querySelector("#of-global-navigation");
  const menuToggle = mount.querySelector("[data-menu-toggle]");
  const settingsTrigger = mount.querySelector("[data-settings-open]");
  const settingsPanel = mount.querySelector("#of-settings-panel");
  const settingsBackdrop = mount.querySelector("[data-settings-backdrop]");
  const settingsClose = mount.querySelector("[data-settings-close]");
  const compactQuery = window.matchMedia("(max-width: 1100px)");
  let locale = document.documentElement.lang === "en" ? "en" : "tr";
  const readStorage = (key) => { try { return window.localStorage.getItem(key); } catch (_) { return null; } };
  const writeStorage = (key, value) => { try { window.localStorage.setItem(key, value); } catch (_) {} };
  const focusables = (container) => Array.from(container.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter((node) => !node.hidden && node.getAttribute("aria-hidden") !== "true" && node.getClientRects().length);

  function updateMenuLabel() {
    const open = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-label", locale === "tr" ? (open ? "Menüyü kapat" : "Menüyü aç") : (open ? "Close menu" : "Open menu"));
  }
  function applyLanguage(next, persist) {
    locale = next === "en" ? "en" : "tr";
    document.documentElement.lang = locale;
    document.querySelectorAll("[data-tr][data-en]").forEach((node) => { const value = node.dataset[locale]; if (value !== undefined) node.innerHTML = value; });
    document.querySelectorAll("[data-aria-tr][data-aria-en]").forEach((node) => node.setAttribute("aria-label", locale === "tr" ? node.dataset.ariaTr : node.dataset.ariaEn));
    document.querySelectorAll("[data-alt-tr][data-alt-en]").forEach((node) => node.setAttribute("alt", locale === "tr" ? node.dataset.altTr : node.dataset.altEn));
    document.querySelectorAll("[data-placeholder-tr][data-placeholder-en]").forEach((node) => node.setAttribute("placeholder", locale === "tr" ? node.dataset.placeholderTr : node.dataset.placeholderEn));
    document.querySelectorAll("[data-title-tr][data-title-en]").forEach((node) => node.setAttribute("title", locale === "tr" ? node.dataset.titleTr : node.dataset.titleEn));
    document.querySelectorAll("[data-content-tr][data-content-en]").forEach((node) => node.setAttribute("content", locale === "tr" ? node.dataset.contentTr : node.dataset.contentEn));
    document.querySelectorAll("[data-set-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.setLanguage === locale)));
    if (persist !== false) writeStorage("ochre-language", locale);
    document.dispatchEvent(new CustomEvent("ochre-language-change", { detail: { lang: locale } }));
    updateMenuLabel();
  }
  function updateActiveLinks() {
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    nav.querySelectorAll("a[data-nav-key]").forEach((link) => {
      const href = link.getAttribute("href").replace(/\/+$/, "") || "/";
      const active = (href === "/studio" && (path === "/" || path === "/studio")) || (href === "/games" && path.startsWith("/games")) || path === href;
      if (active) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
    });
    const accountLink = mount.querySelector("[data-nav-account]");
    if (accountLink) {
      if (path === "/account" || path.startsWith("/account/")) accountLink.setAttribute("aria-current", "page");
      else accountLink.removeAttribute("aria-current");
    }
  }
  function setMenuOpen(open, restoreFocus) {
    const compact = compactQuery.matches;
    if (!compact) open = false;
    const wasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    nav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("of-menu-open", open);
    nav.setAttribute("aria-hidden", String(compact && !open));
    nav.inert = compact && !open;
    updateMenuLabel();
    if (restoreFocus && wasOpen && !open) menuToggle.focus();
    if (open) { const first = focusables(nav)[0]; if (first) first.focus(); }
  }
  function updateResponsiveState() {
    const compact = compactQuery.matches;
    if (!compact) setMenuOpen(false, false);
    else { const open = menuToggle.getAttribute("aria-expanded") === "true"; nav.setAttribute("aria-hidden", String(!open)); nav.inert = !open; }
  }
  function setSettingsTab(name) {
    settingsPanel.querySelectorAll("[data-settings-tab]").forEach((button) => {
      const active = button.dataset.settingsTab === name;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", String(active));
    });
    settingsPanel.querySelectorAll("[data-settings-page]").forEach((page) => { page.hidden = page.dataset.settingsPage !== name; });
  }
  function applySetting(key, enabled, persist) {
    const classes = { "reduce-motion": "of-reduce-motion", "large-text": "of-large-text", "high-contrast": "of-high-contrast" };
    if (!classes[key]) return;
    document.body.classList.toggle(classes[key], Boolean(enabled));
    const input = settingsPanel.querySelector('[data-setting="' + key + '"]');
    if (input) input.checked = Boolean(enabled);
    if (persist !== false) writeStorage("ochre-setting-" + key, String(Boolean(enabled)));
  }
  function loadSettings() {
    ["reduce-motion", "large-text", "high-contrast"].forEach((key) => {
      const stored = readStorage("ochre-setting-" + key);
      const enabled = stored === null ? (key === "reduce-motion" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) : stored === "true";
      applySetting(key, enabled, false);
    });
  }
  function setSettingsOpen(open, restoreFocus) {
    if (open) {
      setMenuOpen(false, false);
      settingsBackdrop.hidden = false;
      settingsPanel.classList.add("is-open");
      settingsPanel.setAttribute("aria-hidden", "false");
      settingsPanel.inert = false;
      document.body.classList.add("of-settings-open");
      settingsTrigger.setAttribute("aria-expanded", "true");
      setSettingsTab("general");
      settingsClose.focus();
    } else {
      const wasOpen = settingsPanel.classList.contains("is-open");
      settingsPanel.classList.remove("is-open");
      settingsPanel.setAttribute("aria-hidden", "true");
      settingsPanel.inert = true;
      settingsBackdrop.hidden = true;
      document.body.classList.remove("of-settings-open");
      settingsTrigger.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) settingsTrigger.focus();
    }
  }
  menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true", false));
  nav.addEventListener("click", (event) => { if (event.target.closest("a[href]") && compactQuery.matches) setMenuOpen(false, false); });
  settingsTrigger.addEventListener("click", () => setSettingsOpen(!settingsPanel.classList.contains("is-open"), false));
  settingsClose.addEventListener("click", () => setSettingsOpen(false, true));
  settingsBackdrop.addEventListener("click", () => setSettingsOpen(false, true));
  settingsPanel.querySelectorAll("[data-settings-tab]").forEach((button) => button.addEventListener("click", () => setSettingsTab(button.dataset.settingsTab)));
  settingsPanel.querySelectorAll("[data-set-language]").forEach((button) => button.addEventListener("click", () => applyLanguage(button.dataset.setLanguage, true)));
  settingsPanel.querySelectorAll("[data-setting]").forEach((input) => input.addEventListener("change", () => applySetting(input.dataset.setting, input.checked, true)));
  document.addEventListener("keydown", (event) => {
    if (settingsPanel.classList.contains("is-open")) {
      if (event.key === "Escape") { event.preventDefault(); setSettingsOpen(false, true); return; }
      if (event.key === "Tab") {
        const items = focusables(settingsPanel); if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
      return;
    }
    if (menuToggle.getAttribute("aria-expanded") === "true") {
      if (event.key === "Escape") { event.preventDefault(); setMenuOpen(false, true); return; }
      if (event.key === "Tab") {
        const items = focusables(nav); if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
  });
  window.addEventListener("resize", updateResponsiveState, { passive: true });
  document.querySelectorAll("#year, #catalog-year, #launcher-year").forEach((node) => { node.textContent = String(new Date().getFullYear()); });
  loadSettings();
  updateActiveLinks();
  updateResponsiveState();
  applyLanguage(readStorage("ochre-language") || document.documentElement.lang || "tr", false);
})();