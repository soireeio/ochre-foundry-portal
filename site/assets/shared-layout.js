(()=>{"use strict";
const mount=document.getElementById("of-site-header");if(!mount)return;
const path=window.location.pathname.replace(/index\.html$/,"");
const globalNavId="primary-nav";
const globalLinks=[["/#ana-sayfa?anchor=home-title","Stüdyo","Studio"],["/#on-izlemeler?anchor=previews-title","Dünyalar","Worlds"],["/#duyurular?anchor=announcements-title","Geliştirme Günlüğü","Development Log"],["/#profil?anchor=founder","Kurucu","Founder"],["/#profil?anchor=contact","İletişim","Contact"]];
const icons={
 studio:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6M8 9h.01M12 9h.01M16 9h.01" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 worlds:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V8m0 5-5-4m5 1 5-5M12 8 9 4m3 4 4-3M5 21h14M7 18h10" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 4 6 5l3 2m7-6 2 3-4 1M7 9 4 8l1 4 4-1m7-3 4-2-1 5-4 1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 log:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h12v16H7a3 3 0 0 1 0-6h12M7 4a3 3 0 0 0 0 6h12M10 8h5m-5 8h5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 5v13m16-11v13" stroke="currentColor" stroke-width="1.2" opacity=".7"/></svg>',
 founder:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 7 4 3 4-6 4 6 4-3-2 8H6L4 7Z" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/><path d="M5 19h14M8 15.5v3.5m8-3.5v3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
 contact:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 account:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 20c.8-3.5 3.2-5.2 7.5-5.2s6.7 1.7 7.5 5.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
};
const descriptions={studio:['Stüdyoyu tanı','Meet the studio'],worlds:['Oyun evrenlerini keşfet','Explore our game worlds'],log:['Yeni notlar ve gelişmeler','Updates and dev notes'],founder:['Kurucu ve yaratıcı ekip','Founder and creative team'],contact:['Bizimle iletişime geç','Get in touch']};
const mobileAccount='<a class="of-mobile-account-link" href="/account/">'+icons.account+'<span class="of-menu-copy"><strong data-tr="Oyuncu Hesabı" data-en="Player Account">Oyuncu Hesabı</strong><small data-tr="Profilini ve oyun kimliğini yönet" data-en="Manage your profile and player identity">Profilini ve oyun kimliğini yönet</small></span><span class="of-menu-arrow" aria-hidden="true">↗</span></a>';
const menuSettings=/^\/account\/?$/.test(path)?'<button class="of-menu-settings" type="button" data-open-settings aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.4 13a7.8 7.8 0 0 0 0-2l2-1.5-2-3.4-2.4 1a7.6 7.6 0 0 0-1.7-1L15 3.5h-4L10.6 6a7.6 7.6 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.5a7.8 7.8 0 0 0 0 2l-2 1.5 2 3.4 2.4-1a7.6 7.6 0 0 0 1.7 1l.4 2.5h4l.4-2.5a7.6 7.6 0 0 0 1.7-1l2.4 1 2-3.4-2-1.5Z" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/><circle cx="13" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="1.35"/></svg><span class="of-menu-copy"><strong data-tr="Ayarlar" data-en="Settings">Ayarlar</strong><small data-tr="Dil, görünüm ve hesap tercihleri" data-en="Language, appearance and account preferences">Dil, görünüm ve hesap tercihleri</small></span><span class="of-menu-arrow" aria-hidden="true">›</span></button>':"";
const nav=mobileAccount+globalLinks.map(([href,tr,en],i)=>{const key=['studio','worlds','log','founder','contact'][i],desc=descriptions[key];return '<a class="of-menu-item of-menu-'+key+'" href="'+href+'">'+icons[key]+'<span class="of-menu-copy"><strong data-tr="'+tr+'" data-en="'+en+'">'+tr+'</strong><small data-tr="'+desc[0]+'" data-en="'+desc[1]+'">'+desc[0]+'</small></span><span class="of-menu-arrow" aria-hidden="true">↗</span></a>'}).join("")+menuSettings;
mount.innerHTML='<header class="of-global-header"><div class="of-global-head"><a class="of-brand" href="/#ana-sayfa" aria-label="Ochre Foundry ana sayfa"><img src="/assets/ochre-mark.svg" alt="" aria-hidden="true"><span class="of-brand-copy"><span class="of-brand-name">OCHRE FOUNDRY</span><span class="of-brand-sub" data-tr="BAĞIMSIZ OYUN STÜDYOSU" data-en="INDEPENDENT GAME STUDIO">BAĞIMSIZ OYUN STÜDYOSU</span></span></a><nav class="of-global-nav primary-nav" id="'+globalNavId+'" aria-label="Ana menü">'+nav+'</nav><div class="of-global-actions"><button class="of-theme-toggle" id="of-theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Açık temaya geç" title="Tema değiştir"><svg class="of-theme-icon of-theme-icon-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.6 8.6 0 0 1 8.9 3.8 8.8 8.8 0 1 0 20.2 15.1Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg><svg class="of-theme-icon of-theme-icon-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 2.5v2.1m0 14.8v2.1M4.7 4.7l1.5 1.5m11.6 11.6 1.5 1.5M2.5 12h2.1m14.8 0h2.1M4.7 19.3l1.5-1.5M17.8 6.2l1.5-1.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg><span class="of-theme-ornament" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 21V4m0 8L6 8m6 1 5-5M12 15l-5 3m5-2 5 3" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button><a class="of-account-link" href="/account/" aria-label="Oyuncu Hesabı"><span class="of-account-label" data-tr="Oyuncu Hesabı" data-en="Player Account">Oyuncu Hesabı</span><span class="of-account-symbol" aria-hidden="true">'+icons.account+'</span></a><button class="menu-toggle" type="button" aria-label="Menüyü aç" aria-expanded="false" aria-controls="'+globalNavId+'"><span class="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span></button></div></div></header>';
mount.insertAdjacentHTML('beforeend',"<div class=\"of-settings-backdrop\" id=\"of-settings-backdrop\" hidden></div>\n<aside class=\"of-settings-panel\" id=\"of-settings-panel\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"of-settings-title\" aria-hidden=\"true\">\n<div class=\"of-settings-head\"><div><p class=\"of-settings-kicker\" data-tr=\"KİŞİSELLEŞTİR\" data-en=\"PERSONALIZE\">KİŞİSELLEŞTİR</p><h2 id=\"of-settings-title\" data-tr=\"Ayarlar\" data-en=\"Settings\">Ayarlar</h2></div><button class=\"of-settings-close\" id=\"of-settings-close\" type=\"button\" aria-label=\"Kapat\">×</button></div>\n<div class=\"of-settings-layout\">\n<nav class=\"of-settings-categories\"><button class=\"of-settings-category is-active\" type=\"button\" data-settings-tab=\"general\"><span class=\"of-settings-category-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 5h16v14H4zM8 9h8M8 13h5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></span><span data-tr=\"Genel\" data-en=\"General\">Genel</span></button><button class=\"of-settings-category\" type=\"button\" data-settings-tab=\"appearance\"><span class=\"of-settings-category-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M12 3v18\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg></span><span data-tr=\"Görünüm\" data-en=\"Appearance\">Görünüm</span></button><button class=\"of-settings-category\" type=\"button\" data-settings-tab=\"accessibility\"><span class=\"of-settings-category-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"4.5\" r=\"2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M4 8h16M12 8v12m0-8-5 8m5-8 5 8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg></span><span data-tr=\"Erişilebilirlik\" data-en=\"Accessibility\">Erişilebilirlik</span></button><button class=\"of-settings-category\" type=\"button\" data-settings-tab=\"account\"><span class=\"of-settings-category-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"8\" r=\"3.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M4.5 20c.8-3.5 3.2-5.2 7.5-5.2s6.7 1.7 7.5 5.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></svg></span><span data-tr=\"Hesap\" data-en=\"Account\">Hesap</span></button></nav>\n<div class=\"of-settings-content\">\n<section class=\"of-settings-page is-active\" data-settings-page=\"general\"><p class=\"of-settings-overline\" data-tr=\"GENEL TERCİHLER\" data-en=\"GENERAL PREFERENCES\">GENEL TERCİHLER</p><h3 data-tr=\"Site dili\" data-en=\"Site language\">Site dili</h3><p data-tr=\"Tek seçim tüm Ochre Foundry sayfalarında geçerlidir.\" data-en=\"One choice applies across every Ochre Foundry page.\">Tek seçim tüm Ochre Foundry sayfalarında geçerlidir.</p><div class=\"of-language-options\"><button type=\"button\" data-set-language=\"tr\" aria-pressed=\"true\"><span class=\"of-language-code\">TR</span><strong>Türkçe</strong><span class=\"of-language-check\">✓</span></button><button type=\"button\" data-set-language=\"en\" aria-pressed=\"false\"><span class=\"of-language-code\">EN</span><strong>English</strong><span class=\"of-language-check\">✓</span></button></div></section>\n<section class=\"of-settings-page\" data-settings-page=\"appearance\" hidden><div class=\"of-palette-summary\" aria-label=\"60 30 10 colour balance\"><div><span class=\"of-palette-swatch of-palette-dark\"></span><strong>60%</strong><small data-tr=\"Siyah / Kömür\" data-en=\"Black / Charcoal\">Siyah / Kömür</small></div><div><span class=\"of-palette-swatch of-palette-light\"></span><strong>30%</strong><small data-tr=\"Beyaz / Fildişi\" data-en=\"White / Ivory\">Beyaz / Fildişi</small></div><div><span class=\"of-palette-swatch of-palette-accent\"></span><strong>10%</strong><small data-tr=\"Ochre vurgu\" data-en=\"Ochre accent\">Ochre vurgu</small></div></div><div class=\"of-settings-theme-note\"><span aria-hidden=\"true\">◐</span><p data-tr=\"Açık ve koyu görünüm arasında geçiş yapmak için üst çubuktaki tema düğmesini kullan.\" data-en=\"Use the theme control in the top bar to switch between light and dark appearance.\">Açık ve koyu görünüm arasında geçiş yapmak için üst çubuktaki tema düğmesini kullan.</p></div><p class=\"of-settings-overline\" data-tr=\"ARAYÜZ\" data-en=\"INTERFACE\">ARAYÜZ</p><h3 data-tr=\"Görünüm\" data-en=\"Appearance\">Görünüm</h3><p data-tr=\"Vurgu rengini ve arayüz yoğunluğunu düzenle.\" data-en=\"Adjust the accent color and interface density.\">Vurgu rengini ve arayüz yoğunluğunu düzenle.</p><button class=\"of-setting-toggle\" type=\"button\" data-setting=\"compact-interface\" aria-pressed=\"false\"><span class=\"of-setting-toggle-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6h16M4 12h16M4 18h16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></span><span><strong data-tr=\"Kompakt arayüz\" data-en=\"Compact interface\">Kompakt arayüz</strong><small data-tr=\"Panel ve aralıkları daha sıkı düzenler.\" data-en=\"Tightens panel spacing and layout.\">Panel ve aralıkları daha sıkı düzenler.</small></span><span class=\"of-toggle-track\"></span></button></section>\n<section class=\"of-settings-page\" data-settings-page=\"accessibility\" hidden><p class=\"of-settings-overline\" data-tr=\"OKUNABİLİRLİK\" data-en=\"READABILITY\">OKUNABİLİRLİK</p><h3 data-tr=\"Erişilebilirlik\" data-en=\"Accessibility\">Erişilebilirlik</h3><p data-tr=\"Metin ve kontrast tercihlerini düzenle.\" data-en=\"Adjust text and contrast preferences.\">Metin ve kontrast tercihlerini düzenle.</p><button class=\"of-setting-toggle\" type=\"button\" data-setting=\"reduce-motion\" aria-pressed=\"false\"><span class=\"of-setting-toggle-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16M7 7l10 10M17 7 7 17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></span><span><strong data-tr=\"Hareketi azalt\" data-en=\"Reduce motion\">Hareketi azalt</strong><small data-tr=\"Geçiş ve animasyonları azaltır.\" data-en=\"Reduces transitions and animations.\">Geçiş ve animasyonları azaltır.</small></span><span class=\"of-toggle-track\"></span></button><button class=\"of-setting-toggle\" type=\"button\" data-setting=\"large-text\" aria-pressed=\"false\"><span class=\"of-setting-toggle-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 19 10 5l6 14M6.5 13h7M17 8h5m-2.5-2.5v5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></span><span><strong data-tr=\"Büyük metin\" data-en=\"Larger text\">Büyük metin</strong><small data-tr=\"Arayüz metinlerini daha rahat okunur hâle getirir.\" data-en=\"Makes interface text easier to read.\">Arayüz metinlerini daha rahat okunur hâle getirir.</small></span><span class=\"of-toggle-track\"></span></button><button class=\"of-setting-toggle\" type=\"button\" data-setting=\"high-contrast\" aria-pressed=\"false\"><span class=\"of-setting-toggle-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M12 3.5v17\" stroke=\"currentColor\" stroke-width=\"1.5\"/></svg></span><span><strong data-tr=\"Yüksek kontrast\" data-en=\"High contrast\">Yüksek kontrast</strong><small data-tr=\"Metin ve arka plan ayrımını güçlendirir.\" data-en=\"Strengthens text and background separation.\">Metin ve arka plan ayrımını güçlendirir.</small></span><span class=\"of-toggle-track\"></span></button><button class=\"of-setting-toggle\" type=\"button\" data-setting=\"strong-focus\" aria-pressed=\"false\"><span class=\"of-setting-toggle-icon\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\"/></svg></span><span><strong data-tr=\"Belirgin odak çerçevesi\" data-en=\"Strong focus outline\">Belirgin odak çerçevesi</strong><small data-tr=\"Klavye ile gezinirken seçili öğeyi belirginleştirir.\" data-en=\"Makes the focused element clearer when navigating by keyboard.\">Klavye ile gezinirken seçili öğeyi belirginleştirir.</small></span><span class=\"of-toggle-track\"></span></button></section>\n\n<section class=\"of-settings-page\" data-settings-page=\"account\" hidden><p class=\"of-settings-overline\" data-tr=\"OYUNCU MERKEZİ\" data-en=\"PLAYER CENTER\">OYUNCU MERKEZİ</p><h3 data-tr=\"Ochre ID hesabın\" data-en=\"Your Ochre ID\">Ochre ID hesabın</h3><p data-tr=\"Oyuncu profilini, güvenlik seçeneklerini, bağlı platformlarını ve oyun verilerini tek merkezden yönet.\" data-en=\"Manage your player profile, security options, linked platforms and game data in one place.\">Oyuncu profilini, güvenlik seçeneklerini, bağlı platformlarını ve oyun verilerini tek merkezden yönet.</p><a class=\"of-settings-account-link\" href=\"/account/\"><span class=\"of-settings-account-icon\">◎</span><span><strong data-tr=\"Hesap merkezini aç\" data-en=\"Open account center\">Hesap merkezini aç</strong><small data-tr=\"Profil, güvenlik, arkadaşlar ve bulut kayıtları\" data-en=\"Profile, security, friends and cloud saves\">Profil, güvenlik, arkadaşlar ve bulut kayıtları</small></span><span aria-hidden=\"true\">↗</span></a><div class=\"of-settings-info-card\"><span data-tr=\"HESAP GÜVENLİĞİ\" data-en=\"ACCOUNT SECURITY\">HESAP GÜVENLİĞİ</span><strong data-tr=\"İki adımlı doğrulama\" data-en=\"Two-factor authentication\">İki adımlı doğrulama</strong><p data-tr=\"Ochre ID hesabına giriş yaptıktan sonra doğrulama uygulamasıyla iki adımlı güvenliği etkinleştirebilirsin.\" data-en=\"After signing in to Ochre ID, you can enable two-step security with an authenticator app.\">Ochre ID hesabına giriş yaptıktan sonra doğrulama uygulamasıyla iki adımlı güvenliği etkinleştirebilirsin.</p></div></section>\n</div></div></aside>\n<div class=\"of-settings-toast\" id=\"of-settings-toast\" role=\"status\" aria-live=\"polite\" aria-atomic=\"true\" hidden><span class=\"of-settings-toast-icon\" aria-hidden=\"true\">✓</span><span class=\"of-settings-toast-copy\" data-tr=\"Tercih kaydedildi\" data-en=\"Preference saved\">Tercih kaydedildi</span></div>");
const menu=mount.querySelector(".menu-toggle"),navNode=mount.querySelector("#"+globalNavId);
const accountLink=mount.querySelector(".of-account-link");
if(accountLink&&/^\/account\/?$/.test(window.location.pathname)){
 const accountLabel=accountLink.querySelector(".of-account-label");
 accountLink.href="/account/";
 const mobileAccountLink=mount.querySelector(".of-mobile-account-link");
 if(mobileAccountLink)mobileAccountLink.href="/account/";
 accountLink.setAttribute("aria-label",document.documentElement.lang==="en"?"Account":"Hesap");
 if(accountLabel){accountLabel.dataset.tr="Hesap";accountLabel.dataset.en="Account";accountLabel.textContent=document.documentElement.lang==="en"?"Account":"Hesap"}
}
const close=()=>{menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label",document.documentElement.lang==="en"?"Open menu":"Menüyü aç");navNode.classList.remove("is-open");navNode.setAttribute("aria-hidden","true");document.body.classList.remove("of-menu-open")};
menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?(document.documentElement.lang==="en"?"Close menu":"Menüyü kapat"):(document.documentElement.lang==="en"?"Open menu":"Menüyü aç"));navNode.classList.toggle("is-open",open);navNode.setAttribute("aria-hidden",String(!open));document.body.classList.toggle("of-menu-open",open);if(open)navNode.scrollTop=0});
navNode.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
const updateActive=()=>{const current=location.hash.replace(/^#/,""),[currentPath,currentQuery=""]=current.split("?"),currentAnchor=new URLSearchParams(currentQuery).get("anchor");navNode.querySelectorAll("a").forEach(a=>{const target=(a.getAttribute("href").split("#")[1]||""),[targetPath,targetQuery=""]=target.split("?"),targetAnchor=new URLSearchParams(targetQuery).get("anchor"),active=targetPath===currentPath&&(targetAnchor?targetAnchor===currentAnchor:!currentAnchor);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})};
window.addEventListener("hashchange",updateActive);window.addEventListener("load",updateActive);updateActive();
document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
window.addEventListener("resize",()=>{if(window.innerWidth>767)close()});
document.querySelectorAll("#year,#catalog-year").forEach(el=>el.textContent=String(new Date().getFullYear()));
const settingsPanel=mount.querySelector("#of-settings-panel"),settingsBackdrop=mount.querySelector("#of-settings-backdrop"),settingsClose=mount.querySelector("#of-settings-close");
const updateLanguageButtons=()=>{const current=document.documentElement.lang==="en"?"en":"tr";mount.querySelectorAll("[data-set-language]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.setLanguage===current)))};
const settingsToast=mount.querySelector("#of-settings-toast"),settingsToastCopy=settingsToast?.querySelector(".of-settings-toast-copy");
let settingsToastTimer=0,settingsToastHideTimer=0;
const showSettingsToast=()=>{if(!settingsToast||!settingsToastCopy)return;const english=document.documentElement.lang==="en";settingsToastCopy.textContent=english?"Preference saved":"Tercih kaydedildi";window.clearTimeout(settingsToastTimer);window.clearTimeout(settingsToastHideTimer);settingsToast.hidden=false;settingsToast.classList.remove("is-leaving");requestAnimationFrame(()=>settingsToast.classList.add("is-visible"));settingsToastTimer=window.setTimeout(()=>{settingsToast.classList.remove("is-visible");settingsToast.classList.add("is-leaving");settingsToastHideTimer=window.setTimeout(()=>{settingsToast.hidden=true;settingsToast.classList.remove("is-leaving")},220)},1900)};
const themeToggle=mount.querySelector("#of-theme-toggle");
const applyTheme=(theme,notify=true)=>{const selected=theme==="light"?"light":"dark";document.body.classList.toggle("of-theme-light",selected==="light");document.documentElement.style.colorScheme=selected;if(themeToggle){themeToggle.setAttribute("aria-pressed",String(selected==="light"));const english=document.documentElement.lang==="en";themeToggle.setAttribute("aria-label",selected==="light"?(english?"Switch to dark theme":"Koyu temaya geç"):(english?"Switch to light theme":"Açık temaya geç"));themeToggle.title=selected==="light"?(english?"Switch to dark theme":"Koyu temaya geç"):(english?"Switch to light theme":"Açık temaya geç")}try{localStorage.setItem("ochre-theme",selected)}catch(_){}if(notify)showSettingsToast()};
let savedTheme="dark";try{savedTheme=localStorage.getItem("ochre-theme")==="light"?"light":"dark"}catch(_){}applyTheme(savedTheme,false);
themeToggle?.addEventListener("click",()=>applyTheme(document.body.classList.contains("of-theme-light")?"dark":"light"));
const oldApplyLanguage=lang=>{const next=lang==="en"?"en":"tr";try{localStorage.setItem("ochre-lang",next)}catch(_){}if(!document.getElementById("app-content")){document.documentElement.lang=next;document.querySelectorAll("[data-tr][data-en]").forEach(el=>{if(el.dataset[next]!==undefined)el.innerHTML=el.dataset[next]})}document.querySelectorAll("[data-placeholder-tr][data-placeholder-en]").forEach(el=>{el.placeholder=next==="en"?el.dataset.placeholderEn:el.dataset.placeholderTr});document.dispatchEvent(new CustomEvent("ochre-language-change",{detail:{lang:next}}));updateLanguageButtons();applyTheme(document.body.classList.contains("of-theme-light")?"light":"dark",false)};
const applyLanguage=(lang,notify=true)=>{oldApplyLanguage(lang);if(notify)showSettingsToast()};
let settingsScrollY=0;
const lockSettingsScroll=()=>{
 settingsScrollY=window.scrollY;
 document.body.style.position="fixed";
 document.body.style.top="-"+settingsScrollY+"px";
 document.body.style.left="0";
 document.body.style.right="0";
 document.body.style.width="100%";
 document.body.classList.add("of-settings-open");
};
let activeSettingsTrigger=null;
const reconcileScrollLocks=()=>{
  const menuOpen=menu?.getAttribute("aria-expanded")==="true";
  const settingsOpen=settingsPanel.classList.contains("is-open");
  document.body.classList.toggle("of-menu-open",menuOpen);
  document.body.classList.toggle("of-settings-open",settingsOpen);
  if(!settingsOpen){document.body.style.position="";document.body.style.top="";document.body.style.left="";document.body.style.right="";document.body.style.width="";}
 };
 window.addEventListener("pageshow",reconcileScrollLocks);
 const closeSettings=()=>{
 if(!settingsPanel.classList.contains("is-open"))return;
 settingsPanel.classList.remove("is-open");
 settingsPanel.setAttribute("aria-hidden","true");
 settingsBackdrop.hidden=true;
 document.body.classList.remove("of-settings-open");
 document.body.style.position="";
 document.body.style.top="";
 document.body.style.left="";
 document.body.style.right="";
 document.body.style.width="";
 window.scrollTo(0,settingsScrollY);
 if(activeSettingsTrigger){
  activeSettingsTrigger.setAttribute("aria-expanded","false");
  if(activeSettingsTrigger.isConnected){const focusTarget=activeSettingsTrigger.closest("#"+globalNavId)?menu:activeSettingsTrigger;focusTarget?.focus();}
  activeSettingsTrigger=null;
 }
};
const openSettings=trigger=>{
 if(settingsPanel.classList.contains("is-open")){closeSettings();return}
 close();
 activeSettingsTrigger=trigger;
 settingsBackdrop.hidden=false;
 settingsPanel.classList.add("is-open");
 settingsPanel.setAttribute("aria-hidden","false");
 lockSettingsScroll();
 trigger.setAttribute("aria-expanded","true");
 settingsClose.focus();
};
document.addEventListener("click",event=>{
 const trigger=event.target.closest("[data-open-settings]");
 if(!trigger)return;
 event.preventDefault();
 openSettings(trigger);
});
settingsClose.addEventListener("click",closeSettings);settingsBackdrop.addEventListener("click",closeSettings);
settingsPanel.querySelectorAll("[data-settings-tab]").forEach(button=>button.addEventListener("click",()=>{const key=button.dataset.settingsTab;settingsPanel.querySelectorAll("[data-settings-tab]").forEach(item=>item.classList.toggle("is-active",item===button));settingsPanel.querySelectorAll("[data-settings-page]").forEach(page=>{const active=page.dataset.settingsPage===key;page.hidden=!active;page.classList.toggle("is-active",active)})}));
settingsPanel.querySelectorAll("[data-set-language]").forEach(button=>button.addEventListener("click",()=>applyLanguage(button.dataset.setLanguage,true)));
document.body.classList.add("of-accent-ochre");
const settingClasses={"reduce-motion":"of-reduce-motion","large-text":"of-large-text","high-contrast":"of-high-contrast","compact-interface":"of-compact-interface","strong-focus":"of-strong-focus"};
settingsPanel.querySelectorAll("[data-setting]").forEach(button=>{const key=button.dataset.setting,cls=settingClasses[key];let enabled=false;try{enabled=localStorage.getItem("ochre-setting-"+key)==="true"}catch(_){}document.body.classList.toggle(cls,enabled);button.setAttribute("aria-pressed",String(enabled));button.addEventListener("click",()=>{enabled=!enabled;document.body.classList.toggle(cls,enabled);button.setAttribute("aria-pressed",String(enabled));try{localStorage.setItem("ochre-setting-"+key,String(enabled))}catch(_){}showSettingsToast()})});
document.addEventListener("ochre-language-change",updateLanguageButtons);
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&settingsPanel.classList.contains("is-open"))closeSettings()});
try{applyLanguage(localStorage.getItem("ochre-lang")==="en"?"en":"tr",false)}catch(_){applyLanguage("tr",false)}
})();

const mountGlobalSkeleton = () => {
  if (document.querySelector("#of-app-skeleton, #of-account-skeleton")) return;
  const skeleton = document.createElement("div");
  skeleton.id = "of-global-skeleton";
  skeleton.className = "of-global-skeleton";
  skeleton.setAttribute("aria-hidden", "true");
  skeleton.innerHTML = '<div class="of-global-skeleton-head"><i></i><span></span><b></b></div><div class="of-global-skeleton-main"><i></i><strong></strong><span></span><span></span><div></div></div>';
  document.body.append(skeleton);
  const finish = () => {
    skeleton.classList.add("is-done");
    window.setTimeout(() => skeleton.remove(), 260);
  };
  if (document.readyState === "complete") finish();
  else window.addEventListener("load", finish, { once: true });
};
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountGlobalSkeleton, { once: true });
else mountGlobalSkeleton();

const scrollProgress = document.createElement("div");
scrollProgress.id = "of-scroll-progress";
scrollProgress.className = "of-scroll-progress";
scrollProgress.setAttribute("aria-hidden", "true");
scrollProgress.innerHTML = '<span class="of-scroll-progress-track"></span><span class="of-scroll-progress-fill"></span><svg class="of-scroll-progress-tree" viewBox="0 0 24 32"><path d="M12 30V5m0 11L5 10m7 3 7-7M12 21l-6 4m6-2 6 4" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="of-scroll-progress-root"></span>';
document.body.append(scrollProgress);
let scrollProgressFrame = 0;
let scrollProgressRange = 0;
let scrollProgressVisible = false;
const scrollProgressFill = scrollProgress.querySelector(".of-scroll-progress-fill");
const measureScrollProgress = () => {
  const root = document.documentElement;
  scrollProgressRange = Math.max(root.scrollHeight, document.body.scrollHeight) - window.innerHeight;
  scheduleScrollProgress();
};
const updateScrollProgress = () => {
  scrollProgressFrame = 0;
  const progress = scrollProgressRange > 8 ? Math.min(1, Math.max(0, window.scrollY / scrollProgressRange)) : 0;
  scrollProgress.style.setProperty("--of-scroll-progress", String(progress));
  if (scrollProgressFill) scrollProgressFill.style.transform = "scaleY(" + progress + ")";
  const visible = scrollProgressRange > 8 && window.scrollY > 72;
  if (visible !== scrollProgressVisible) {
    scrollProgressVisible = visible;
    scrollProgress.classList.toggle("is-visible", visible);
  }
};
const scheduleScrollProgress = () => {
  if (scrollProgressFrame) return;
  scrollProgressFrame = window.requestAnimationFrame(updateScrollProgress);
};
window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
window.addEventListener("resize", measureScrollProgress, { passive: true });
window.addEventListener("load", measureScrollProgress, { once: true });
if ("ResizeObserver" in window) {
  const scrollProgressObserver = new ResizeObserver(measureScrollProgress);
  scrollProgressObserver.observe(document.body);
}
measureScrollProgress();
