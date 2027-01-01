# OCHRE FOUNDRY — WEBSITE PROJECT MEMORY
Updated: 2026-12-29

## Identity
- Official studio brand: **Ochre Foundry**. Public copy must not use the legacy VeyRath/Veyrath identity.
- Official central portal: https://ochre-foundry.pages.dev/ (user-confirmed existing domain; do not create a second Pages project).
- Existing live KOKVARA OATH site https://kokvara-oath.pages.dev/ must remain intact until migration is verified.
- Source repository is historically named `ufukyusufbukuk/Veyrath-Web`; repository name is legacy metadata only.
- Portal work is isolated on branch `ochre-foundry-portal`; do not merge to `main` until the separate Pages project is configured and approved.

## Product architecture and truth
- Central studio homepage focuses on the studio, its worlds, the Kokvara Oath showcase, development journal/social channels, founder and contact.
- Homepage no longer displays Ochre Player Services / Ochre ID, account registration, or an official downloads center.
- Kokvara Oath is clearly marked **In Development**; visitors are directed to the game page and development/social channels.
- Existing KOKVARA OATH page/assets are preserved at `/games/kokvara-oath/`.
- Never claim unimplemented authentication, friends, rankings, achievements, saves or account features are operational.
- Do not invent contact email addresses, release dates, downloads, partnerships or operational services. The contact CTA points to the verified Ochre Foundry Instagram account.

## Design / technical
- Premium cinematic studio identity: deep charcoal/black, restrained copper/amber (#B86B35 / #D98A4E), parchment-toned typography, subtle grain, radial light, hover depth and scroll reveal.
- Homepage is bilingual. Every visible content string with TR/EN variants switches through the EN/TR control.
- At viewport widths <=767px, navigation collapses to studio mark, language control and a fullscreen dark hamburger menu.
- Kokvara Oath is the central full-width cinematic showcase, with existing image assets in 16:9 gallery frames. Gallery assets are existing repository files, not vector placeholders.
- Static HTML/CSS/JS, Cloudflare Pages compatible, no paid APIs or tracking scripts. Reduced-motion and keyboard focus states are supported.
- Homepage JSON-LD graph declares Organization, Person (Ufuk Yusuf Bükük) and VideoGame (Kokvara Oath); metadata includes canonical, Open Graph, Twitter card, description, author and robots.
- Structured data improves identity consistency but does not guarantee Google ranking or a knowledge panel.

## Founder / official profiles
- Public founder: **Ufuk Yusuf Bükük**, title **Founder & Game Director**.
- Official profiles: Instagram https://www.instagram.com/ochrefoundry/ ; YouTube https://www.youtube.com/@ochrefoundryy ; X https://x.com/OchreFoundryDev ; Threads https://www.threads.com/@ochrefoundry ; TikTok https://www.tiktok.com/@soire_e0.

## Hosting safeguards
- Cloudflare Pages project target name is `ochre-foundry` (`wrangler.toml`); Pages output directory remains `./site`.
- The user confirmed the `ochre-foundry.pages.dev` Pages site already exists. Do not create another Pages project. Keep portal source changes isolated on `ochre-foundry-portal`; do not merge or deploy without explicit instruction and do not disturb `kokvara-oath.pages.dev`.
- This branch is a prepared migration candidate; its latest source commits are not assumed to be live until deployment is independently verified.
- Do not start Actions workflows or deployment without explicit user instruction.

## Change log
- 2026-12-25: Rebuilt `site/index.html` as a premium bilingual studio portal. Removed player services/account/download center; replaced defensive copy with concise development messaging; localized eyebrow labels; added mobile fullscreen navigation, copper/amber lighting, grain, reveal motion, cinematic full-width Kokvara Oath showcase, existing 16:9 image gallery, and Organization/Person/VideoGame JSON-LD. Contact CTA uses verified Instagram profile. No Actions workflow or production deployment started. Live visual QA remains pending.

- 2026-12-25: Refined homepage imagery and responsive identity: removed all legacy VeyRath/gallery image references from the Kokvara showcase; gallery now points to `/assets/concept-1.jpg`, `/assets/concept-2.jpg`, and `/assets/concept-3.jpg`; hero and game showcase use independent `/assets/hero-bg.jpg` and `/assets/kokvara-main.jpg` paths; mobile header hides the studio descriptor and retains the language control plus fullscreen hamburger navigation; founder seal uses the existing Ochre emblem SVG instead of text initials. Image files are intentionally path placeholders for the studio's own artwork. No deployment or Actions run started.

- 2026-12-25: Temporarily disabled the three Kokvara concept gallery figures by wrapping the gallery markup in an HTML comment. Removed missing `hero-bg.jpg` and `kokvara-main.jpg` CSS background references. Hero and showcase now use CSS-only charcoal gradients, copper/amber radial light, layered haze, and the existing `ochre-mark.svg` as a large translucent watermark. Existing founder emblem remains the only active image element and references a verified SVG asset. No deployment or Actions run started.


## 2026-12-25 — Ochre ID / Passport / Cloud ilk altyapı
- Kullanıcının önceki açık talimatı korunuyor: ana stüdyo sayfasında Ochre ID, hesap kayıt formu veya indirme merkezi tanıtımı gösterilmeyecek. Oyuncu hizmetleri ayrı `/account/` rotasında hazırlanır; ana sayfaya otomatik bağlantı eklenmez.
- Supabase projesi: mevcut `Veyrath` projesi (`uwzkkwzchgqrbhpgaott`, ap-northeast-1). Mevcut oyun tablolarına dokunulmadı; yeni ortak platform tabloları `ochre_` ad alanında ayrıştırıldı.
- Oluşturulan tablolar: `public.ochre_profiles` (benzersiz OCH- oyuncu kimliği ve görünen ad), `public.ochre_game_catalog` (Kokvara Oath katalog kaydı, geliştirme aşamasında), `public.ochre_cloud_saves` (oyun/slot bazlı JSONB kayıtları, 1 MiB sınırı, revision ve zaman damgası).
- Üç tabloda da RLS etkin. Profilde yalnızca kendi satırını okuma/oluşturma ve görünen adını güncelleme; bulut kayıtlarında yalnızca kendi satırını okuma/oluşturma/güncelleme/silme politikaları kuruldu. Oyun kataloğu salt okunur.
- Ayrı `/account/` sayfası oluşturuldu: e-posta magic-link giriş/kayıt, Ochre Passport profil görünümü, Ochre Play oyun kataloğu ve Ochre Cloud kayıt durumu. Oturum açan oyuncu, aynı Supabase kimliğiyle Godot oyununa giriş yapabilmek için ayrıca oyun parolası belirleyebilir. Sayfa `noindex,nofollow`; ana sayfa navigasyonuna eklenmedi.
- Güvenlik: tarayıcıda yalnızca Supabase publishable key kullanılır; service-role/secret key yoktur. Supabase JS CDN sürümü 2.121.0 olarak sabitlendi. Şifre toplanmaz/saklanmaz.
- **Durum: VERİTABANI ALTYAPISI VE WEB KODU BRANCH'E COMMIT EDİLDİ.** Magic-link üretim testi henüz yapılmadı. Supabase Auth redirect allowlist'e `https://ochre-foundry.pages.dev/account/` eklenmesi gerekir; mevcut connector bu Auth URL ayarını değiştirmeyi desteklemiyor. Cloudflare Pages ayrı proje/deploy ve canlı tarayıcı QA henüz doğrulanmadı. Magic-link üretim testi henüz yapılmadı. Supabase Auth redirect allowlist'e `https://ochre-foundry.pages.dev/account/` eklenmesi gerekir; mevcut connector bu Auth URL ayarını değiştirmeyi desteklemiyor. Cloudflare Pages ayrı proje/deploy ve canlı tarayıcı QA henüz doğrulanmadı.
- Godot tarafı: Kokvara Oath'ın VeyrathCloud autoload'unda ortak ochre_cloud_saves/RPC yolu hazır; ancak USE_OCHRE_CLOUD_STORAGE=false güvenlik anahtarı nedeniyle yeni yol henüz etkin değil. Mevcut eski bulut kayıt yolu çalışmaya devam ediyor. RPC migration veritabanına bağlantı zaman aşımı nedeniyle henüz uygulanıp doğrulanamadı. Ayrı bir genel Godot Ochre SDK ve diğer oyun entegrasyonları henüz yok. Başarımlar/istatistikler/arkadaşlar da uygulanmadı.
- Supabase güvenlik denetimi yeni tablolarda RLS/policy yapılandırmasını doğruladı. Projede önceden var olan `public.rls_auto_enable()` SECURITY DEFINER erişim uyarısı ve Auth leaked-password koruması uyarısı yeni tabloların dışında kaldı; bu görevde değiştirilmedi.
- Supabase migration: `ochre_player_identity_and_cloud_saves` başarıyla uygulandı. Tablolar ve policy sayıları SQL sorgusuyla doğrulandı: profiles 3, game catalog 1, cloud saves 4.

- Ek güvenlik sertleştirmesi: authenticated rolünün cloud-save `user_id`, `id`, `revision`, `created_at` ve `updated_at` alanlarını değiştirmesi engellendi; yalnızca oyun/slot/sürüm ve kayıt payload alanları yazılabilir. SQL doğrulaması `user_id` ve `revision` update yetkilerini false, `save_data` update yetkisini true döndürdü.
- İkinci Supabase migration: `ochre_cloud_save_column_privileges` başarıyla uygulandı ve migration listesinde doğrulandı.
- GitHub commit: `e7e2e5307cf0d22f53953ac954680d72b7d7e1d7` — Ochre ID ve oyuncu bulut altyapısı. Takip commit'i `bca56cfc67ed15ab97d6c5c37c3a4783e4aac716` — cloud-save kolon yetkileri sertleştirmesi ve bellek kaydı.

- Ortak Godot kimliği için hesap sayfasına oyun parolası oluşturma alanı eklendi. Web hesabı magic-link kullanır; Kokvara Oath'ın mevcut e-posta/parola girişi aynı Supabase Auth kullanıcısını kullanır. Parola tarayıcı uygulamasında saklanmaz; yalnızca Supabase Auth'a iletilir.
- Godot bulut kayıt entegrasyonu için `ochre_upsert_cloud_save` RPC migration'ı hazırlandı; Supabase veritabanı bağlantısı zaman aşımı nedeniyle bu aşamada uygulanıp doğrulanamadı. RPC uygulanmadan Godot tarafındaki yeni kayıt yazımı etkin kabul edilmez.

- Godot istemci entegrasyonu kaynak commit'i: `ufukyusufbukuk/Kokvara-Oath` main `4add7d1c23dcc4b218cff86dd02e974740a781a9`. Aktif istemci artık eski Veyrath tablo/RPC adlarını kullanmıyor; JSONB yükleme ve oyun/slot kapsamı eklendi. Gerçek bulut bağlantısı RPC migration uygulanana kadar BEKLİYOR.

- Geçiş güvenliği: game repo commit 9ec76dd9d7e6a33150b1a79a5d75c463bc1807f8 ile yeni ortak cloud storage yolu doğrulanana kadar kapalı tutuldu; mevcut eski bulut kayıt senkronizasyonu korundu.


## 2026-12-25 — Ochre ID portal UX clarification
- Account area remains separate at `/account/`; the studio homepage navigation is unchanged.
- Added in-account navigation for Overview, Profile, Games, and Cloud Saves so the signed-in passport reads as a player account hub rather than a single long form.
- Corrected password semantics: Supabase Auth password is the shared **Ochre ID account password**, not a Kokvara-only or per-game password. Kokvara Oath is the first planned game client for this shared sign-in. The UI and status messages now use this accurate terminology.
- No unsupported functionality was added: game catalog continues to show development status; cloud saves remain explicitly pending until the database RPC and Godot client are verified.
- No production deployment or GitHub Actions workflow was started. Changes are isolated to `ochre-foundry-portal`.


## 2026-12-25 — Purchase entitlement foundation
- Approved business model: Kokvara Oath is a one-time purchase with lifetime access on the platform where it was purchased. Ochre ID remains free. No default cross-buy between Steam and Google Play.
- Applied Supabase migrations ochre_purchase_entitlements and ochre_purchase_catalog_and_policy to project uwzkkwzchgqrbhpgaott.
- Added ochre_platform_accounts for server-verified Steam / Google Play account links, ochre_purchase_transactions for verified store transactions, and ochre_entitlements for platform-scoped lifetime ownership (expires_at IS NULL). RLS is enabled. Client roles cannot write transaction or entitlement rows; purchase transactions have an explicit deny policy. Authenticated users can read only their own linked accounts and entitlements.
- Seeded the Kokvara Oath catalog record as in development with PC (Steam) and Android (Google Play) platform labels.
- Ochre Passport now includes a Purchases section that displays only entitlements linked to the signed-in Ochre ID. It explicitly explains that store purchases remain tied to their store accounts until a verified account-link flow exists.
- **Not complete:** Steam ownership verification, Google Play purchase-token verification, refund/revocation notifications, secure account linking, store product IDs, secret configuration, Godot client checks, and live purchase tests. No client-side purchase flag is trusted. No Actions or deployment was started.


## 2026-12-25 — Ochre Foundry homepage visual refinement
- Refined the main studio homepage on the isolated ochre-foundry-portal branch. The Kokvara Oath showcase now uses the existing repository artwork at /assets/kokvara-hero-background.png instead of relying on empty gradients alone.
- Replaced the CSS-only diamond brand mark with the existing official Ochre emblem SVG in the header and footer.
- Improved hero typography and spacing, studio feature cards, cinematic showcase overlays, journal panels, founder panel, CTA contrast, and mobile-specific image positioning.
- Kept the homepage bilingual, retained all verified social destinations and existing page sections, and preserved the separate /account/ route (not added to the homepage navigation).
- No new art placeholders, external paid assets, tracking scripts, Actions runs, or production deployment were added. Live visual screenshot QA is still pending because the separate Ochre Foundry Pages deployment has not been verified.

- Follow-up visual QA adjustment: the Kokvara Oath artwork and dark overlays extend to the full viewport width while the content remains on the centered max-width grid, avoiding side gutters around the cinematic showcase.


## 2026-12-25 — Full Ochre Foundry portal visual redesign
- Redesigned the portal visual language across the studio homepage, Ochre ID / Passport account portal, Kokvara Oath page integration layer, and founder profile.
- Added shared motion/interaction tokens and a multicolor but restrained palette: copper/amber for studio identity, teal for cloud/service status, violet for Passport identity, green for game library, and gold for platform purchase entitlements.
- Homepage now has stronger gradient lighting, animated brand emblem, accent-colored studio cards, richer CTA buttons, and refined reveal transitions. Existing bilingual content, navigation, artwork, metadata, and the isolated /account route remain intact.
- Account portal now has a five-part ecosystem navigation rail (Ochre ID, Passport, Play, Cloud, Store License) linked to the existing sections. Each system surface has a distinct accent color. Existing auth, Supabase client logic, entitlement display, and honest pending states are preserved.
- Founder profile rebuilt as a responsive studio-branded page with animated emblem/orbits, color-coded value cards, social links, and existing Person/Organization structured data.
- Kokvara Oath page receives the shared interaction layer while retaining its separate steppe/bronze art direction and existing game-specific CSS.
- No production deployment, Actions run, or live screenshot verification was started. Changes remain isolated to ochre-foundry-portal.

- Follow-up interaction pass: founder profile now has a working TR/EN toggle; ecosystem rail routes signed-out visitors to the Ochre ID sign-in panel and signed-in visitors to their selected Passport/Play/Cloud/License section.


## 2026-12-25 — Professional visual correction / editorial art direction
- Replaced the generic circle-cross placeholder with a clean, light-on-transparent Ochre Foundry monogram based on the studio's supplied official branding artwork in Kokvara Oath assets.
- Removed the previous multicolor system: Ochre Foundry now uses a restrained charcoal / warm ivory / ochre palette with copper as the only accent. Teal, violet, and green are no longer used as decorative page colors.
- Homepage changed from colored boxed components to editorial layout: open typographic hero, unboxed three-column studio principles, full-bleed Kokvara Oath artwork, divider-led journal, and an unboxed founder feature. Existing game art remains the visual focal point.
- Ochre ID / Passport changed from tile navigation and colored dashboard cards to plain service links, a single focused sign-in surface, quiet section navigation, and line-based library/license/save rows. Existing Supabase/auth and entitlement code retained.
- Founder profile now uses the same restrained palette, a clear logo placement, typographic hierarchy, and open columns instead of colored cards/orbit decoration.
- Kokvara Oath studio backlink now includes the official Ochre Foundry mark; removed the generic geometric placeholder from the game wordmark header.
- Reference review: Larian Studios' official homepage uses a prominent game feature, direct game navigation, and editorial sections for games, studio, and careers; Remedy's official homepage leads with its creative mission and a concise games/news hierarchy. Adapted these principles without copying their layouts or brand assets.
- Verification in this pass is source-level only; live browser screenshot QA and deployment remain pending. No Actions workflow was started.

- Final refinement: added a single understated "Oyuncu hesabı / Player account" route to the studio navigation and footer so Ochre ID is discoverable without a dashboard tile. Added a mobile reduced-motion override to the homepage visual layer.


## 2026-12-25 — Ochre Foundry amblem düzeltmesi
- Kullanıcı, önceki SVG amblemin kesik/eksik olduğunu ve site paletiyle uyumsuz göründüğünü bildirdi.
- Orijinal marka referansı `ufukyusufbukuk/Kokvara-Oath/assets/branding/image_4be26606.jpg` doğrudan incelendi. Önceki `ochre-mark.svg` çiziminin halka ve iç monogramı eksik temsil ettiği doğrulandı.
- `site/assets/ochre-mark.svg` tam kare 1024×1024 görünüm kutusuyla yeniden oluşturuldu; tam halka ve iç monogram tek parça, kırık beyaz `#eeeae2` olarak tanımlandı. Arka plan şeffaf bırakıldı.
- Site ana sayfası, hesap ve kurucu stillerinde kullanılan kırık beyaz marka tonu mevcut koyu kömür zeminle eşleştirildi; bakır/kehribar yalnızca vurgu rengi olarak korunuyor.
- Kaynak kod güncellemesi yapıldı; canlı dağıtım ve tarayıcı ekran görüntüsü doğrulaması yapılmadı. Actions başlatılmadı.



## 2026-12-25 — Ochre Passport hesap merkezi UX yenilemesi
- Kullanıcı hesabının Supercell benzeri, oyun odaklı ve premium bir oyuncu merkezi gibi görünmesi istendi; marka kimliği kopyalanmadan oyuncu profili hiyerarşisi güçlendirildi.
- `site/account/index.html`: Passport kimlik alanı gerçek oyuncu profili başlığına dönüştürüldü; dinamik avatar baş harfleri, görünen ad, OCHRE oyuncu ID'si, e-posta ve hesap durumu alanları eklendi.
- `site/assets/ochre-id.js`: Supabase `ochre_profiles.display_name` verisi profil başlığına aktarılıyor; ad kaydedildiğinde avatar baş harfleri ve görünen ad anında güncelleniyor. Auth, profil kaydetme, parola, katalog, lisans ve kayıt işlevleri korundu.
- `site/assets/ochre-account.css`: koyu kömür/kırık beyaz/bakır renk sistemi içinde daha güçlü tipografi, daha belirgin Passport profil alanı, dairesel oyuncu avatarı, sade navigasyon ve mobil uyumlu hesap düzeni eklendi.
- **Oyuncu seviyesi bilinçli olarak gösterilmedi:** Godot tarafında `experience` XP değişkeni var ancak doğrulanmış bir seviye/XP eşik sistemi, hesap profiline senkronizasyonu ve oyun HUD'ında kalıcı oyuncu adı/seviye bandı henüz yok. XP şu an yerel oyun ilerlemesinde; ortak Ochre Cloud yazımı da RPC doğrulaması beklediği için hesaplar arası ilerleme kaynağı olarak kullanılamaz.
- **Godot içi Google Play Games benzeri overlay bu görevde uygulanmadı.** Mevcut hesap paneli e-posta/parola girişi ve bulut kayıt işlemlerini sunuyor; oyuncu adı/seviye HUD bileşeni bulunmuyor.
- Kaynak kod kontrolleri yapıldı; canlı tarayıcı screenshot QA, Auth akış testi ve deployment yapılmadı. GitHub Actions başlatılmadı.

## 2026-12-25 — Ochre ID ortak oyuncu ağı / Passport genişletmesi
- Ochre Passport artık yalnızca giriş ve lisans ekranı değil; ortak oyuncu profilinin merkezidir. Hesap ekranına Arkadaşlar, Başarımlar, Oyun Geçmişi ve dört temel oyuncu metriği (oyun sayısı, doğrulanmış başarım sayısı, toplam oturum süresi, seviye) eklendi.
- Arkadaş sistemi: OCH- oyuncu ID'siyle arama, istek gönderme, gelen isteği kabul/ret ve arkadaş kaldırma. Profil dizininde yalnızca oyuncu kimliği/görünen ad/oyuncu ilerleme alanları bulunur; e-posta alanı oyuncu dizininde paylaşılmaz.
- Başarım kataloğu ochre_achievements, oyuncu kazanımları ochre_user_achievements tablolarında. Kokvara Oath için ilk dört gerçek oyun kilometre taşı tanımlandı: İlk Yemin (prolog), İlk Çatışma, Bölge Muhafızı ve Dokuz Kök. İstemciden gelen kazanımlar client_reported olarak kalır; yalnızca güvenilir sunucu entegrasyonu server_verified işaretleyebilir. Passport bunları ayrı etiketler.
- Oyun geçmişi ochre_game_sessions tablosunda; süre DB tarafından ended_at - started_at ile hesaplanır. ochre_end_game_session(uuid) kullanıcı oturumunu güvenli biçimde kapatır. ochre_player_stats güvenli, security_invoker görünümüdür ve yalnızca oturum sahibinin özetini döndürür.
- Ortak oyuncu seviyesi XP'den hesaplanır: level = floor(sqrt(XP / 250)) + 1. Başlangıç eşikleri: 0 XP → Seviye 1, 250 XP → Seviye 2, 1.000 XP → Seviye 3, 2.250 XP → Seviye 4. XP reported_xp olarak işaretlenir; bu aşamada istemci kaynaklıdır, rekabetçi/anti-cheat doğrulaması değildir.
- Supabase migrations başarıyla uygulandı: 20261225195059_ochre_player_network_social_achievements_history, 20261225195146_ochre_reported_player_level_progress, 20261225195336_ochre_kokvara_achievements_and_session_finish, 20261225195400_ochre_platform_foreign_key_indexes. Aynı SQL dosyaları supabase/migrations/ altında repoya eklendi.
- RLS etkin; arkadaş ilişkileri taraflarla sınırlı, kullanıcı başarımları ve oturumları sahibine ait, katalog yalnızca aktif kayıtları okutur. Profil yazma yetkileri sütun bazında display_name ve reported_xp ile sınırlandırıldı. Oyuncu oturumu sonlandırma fonksiyonu SECURITY INVOKER.
- Supabase security advisor kontrolünde yeni ağ tablolarına ilişkin güvenlik uyarısı kalmadı. Önceden var olan rls_auto_enable() fonksiyonunun EXECUTE yetkisi public/anon/authenticated rollerinden kaldırıldı. Kalan Auth uyarısı: leaked-password protection kapalı; mevcut kullanıcı parolalarını etkilememek için otomatik açılmadı. Performans advisor'ındaki eski ochre_cloud_saves.game_id ve ochre_platform_accounts.user_id FK indeks eksikleri giderildi; kullanılmamış indeks uyarıları yeni tabloların henüz kullanıcı trafiği almamasından kaynaklanıyor.
- Godot Kokvara-Oath tarafında profil/XP yükleme ve senkronizasyonu, oyun oturumu açma-kapama, milestone başarımlarını bildirme ve oyun HUD'ında ad/oyuncu ID/seviye gösterimi eklendi. Şu an yalnızca Kokvara Oath bağlandı; diğer Ochre oyunları henüz entegre değil.
- Bilinçli sınırlar: istemci XP/başarım verisi anti-cheat doğrulamasından geçmiyor; oyun beklenmedik biçimde kapatılırsa oturum sonlandırma isteği gönderilemeyebilir; Steam/Google Play hesap doğrulaması ve satın alma işlemleri, PSN/Xbox bağlantıları, çapraz oyun/arkadaş çevrimiçi durumu henüz tamamlanmadı.
- Doğrulama: Supabase migration kayıtları, tablolar, RLS politikaları, achievement seed verileri, session RPC, seviye formülü ve security advisor kontrol edildi. Godot pytest, GDScript parser/runtime, web tarayıcı ekran görüntüsü ve canlı hesap testi çalıştırılmadı. Deployment ve Actions başlatılmadı.
- İlgili game repo commitleri: 99b9a105, 4b424a77, 293f3c33, 6b5211e0, 66fd6af0, d5738b50, 0afa6a51, 293a754d. İlgili portal migration ve UI değişiklikleri bu dalda; son migration dosyası commit'i c7862e1.


- Son güvenlik düzeltmesi: Supabase migration 20261225195500_revoke_rls_auto_enable_rpc_execution ile mevcut event-trigger fonksiyonunun RPC EXECUTE yetkisi kalıcı migration olarak da kaydedildi. Son security advisor kontrolünde yalnızca Supabase Auth leaked-password protection ayarının kapalı olduğu uyarısı kaldı.
- Son kaynak doğrulaması: hesap HTML'inde 44 benzersiz ID, yinelenen ID yok; JavaScript'in kullandığı tüm ID seçicileri HTML'de mevcut; hesap CSS süslü parantez sayısı dengeli; beş migration dosyası dalda mevcut. Bunlar kaynak kontrolleridir, tarayıcı/gerçek hesap testi değildir.


## 2026-12-25 — Ochre Foundry Platform PWA ilk sürüm
- Yeni, ayrı `/platform/` alanı eklendi. PC ve Android tarayıcılarında kurulabilir PWA olarak tasarlandı; ana stüdyo sitesi ve mevcut `/account/` kimlik merkezi korunuyor.
- Platform arayüzü: Ana sayfa, Ochre Store, oyun kütüphanesi, oyuncu profili/XP özeti, arkadaşlar ve Ochre ID bağlantıları. TR/EN arayüz geçişi, dar ekran menüsü ve uygulama yükleme istemi eklendi.
- Supabase mevcut Ochre ID altyapısı kullanılıyor: `ochre_profiles`, `ochre_game_catalog`, `ochre_entitlements` ve `ochre_player_stats`. Yeni bir ücretli servis, ayrı üyelik veya yeni kullanıcı veritabanı eklenmedi.
- PWA manifesti ve uygulama kabuğu için service worker önbelleği eklendi. Supabase Auth ve REST istekleri service worker önbelleğine alınmaz. PWA kurulumu, native Windows EXE veya Android APK değildir.
- Mağaza şu an yalnızca katalog/ürün keşif yüzeyidir. Ödeme düğmeleri bilinçli olarak devre dışıdır; Steam satın alma doğrulaması, Google Play Billing/purchase-token doğrulaması, iade/iptal webhook'ları ve güvenli lisans ataması tamamlanmadan gerçek ödeme alınmaz. Platform lisansı satın alınan mağazaya bağlı kalır; cross-buy varsayılan değildir.
- Kütüphanede yalnızca Supabase üzerinde doğrulanmış etkin platform lisansları listelenir. Oyun indirme/kurulum/güncelleme ve çalıştırma düğmeleri, dağıtılabilir oyun paketi ve launcher servisleri henüz bulunmadığı için devre dışıdır. Kokvara Oath katalog kaydı hâlâ geliştirme aşamasındadır.
- Ochre ID girişinde mevcut Supabase Auth magic-link akışı kullanılır; platformdan gönderilen giriş bağlantısı izin listesinde mevcut olan `/account/` adresine döner. Aynı origin oturumu platformda yeniden açılır.
- `site/account/index.html` üst navigasyonuna Platform bağlantısı eklendi.
- Ek hata düzeltmesi: `site/assets/ochre-id.js` içindeki `renderActivity` fonksiyonuna eksik `stats` parametresi eklendi; oyuncu istatistikleri artık tanımlanmamış değişkene erişmeye çalışmaz.
- Kaynak değişiklikleri `ochre-foundry-portal` dalında commit edildi. GitHub Actions, Pages deployment, canlı PWA kurulum testi, tarayıcı screenshot QA, gerçek ödeme veya oyun paketi indirme testi başlatılmadı.
- Sonraki teknik aşama: platforma gerçek PC/Android dağıtım kanallarını bağlamak; Steamworks ve Google Play satın alma doğrulaması için gerekli ürün kimlikleri/mağaza hesapları ve sunucu tarafı doğrulama katmanını kurmak. Native launcher ancak paket kurulum/güncelleme/oyun çalıştırma protokolü netleştikten sonra ayrı istemci olarak ele alınmalı.


## 2026-12-25 — Store ownership verification backend (source staged)
- Mevcut Supabase satın alma şeması yeniden doğrulandı: `ochre_platform_accounts`, `ochre_purchase_transactions`, `ochre_entitlements`; istemci rollerinde transaction/entitlement yazma yetkisi yok. Mevcut RLS ve platform kapsamlı lifetime lisans modeli korundu.
- `supabase/functions/ochre-verify-store-purchase/index.ts` eklendi. Supabase Auth access token doğrulaması sonrası Steam ve Google Play doğrulama yollarını sunar; service-role/secret key yalnızca Edge Function runtime'ında kullanılır.
- Steam: Web API session ticket `AuthenticateUserTicket` ile doğrulanır; aynı `ochre-foundry` ticket identity kullanılır; ardından `CheckAppOwnership` permanent AppID ownership denetler. Geçici erişim, Family Sharing, free weekend ve PC Café erişimi lifetime satın alma kabul edilmez. Steam hesabı yalnızca ownership doğrulandıktan sonra bağlanır.
- Google Play: Android Publisher API `purchases.productsv2.getproductpurchasev2` kullanılır. `purchaseStateContext.purchaseState`, tam product ID ve `obfuscatedExternalAccountId` eşleşmesi kontrol edilir. Hesap bağlama değeri `SHA-256("ochre:" + Supabase auth user UUID)`; istemci BillingClient bu değeri purchase öncesi set etmelidir. Ham purchase token veritabanına yazılmaz; SHA-256 özeti tutulur. Doğrulama sonrası one-time purchase acknowledge çağrısı yapılır.
- İşlem ve lisans yazımları server-side service key ile yapılır; mevcut unique constraint'ler idempotent upsert için kullanılır. Steam sahipliği kaybolursa ilgili Steam entitlement revoked yapılır.
- Edge Function kaynakları ve operasyon sözleşmesi commit edildi; ancak **function deploy edilmedi**. Mevcut Supabase bağlantısında Edge Function secret oluşturma/rotasyon aracı yok. Steam publisher key/AppID, Google service-account JSON ve Play product ID henüz sağlanmadı.
- Bilinen açıklar: Google RTDN refund/revocation webhook'u yok; Godot Steam ticket ve Google Play Billing entegrasyonları yok; Steam AppID ve Play product ID tanımlı değil; web/PC doğrudan kart ödeme sağlayıcısı seçilmedi; imzalı offline entitlement cache ve launch gate yok. Ödeme butonları kapalı kalmalı.
- Google Play'de uygulama içi dijital oyun satışı Play Billing politikasına tabi; istisna/alternatif program doğrulanmadan harici ödeme yönlendirmesi yapılmamalı. Kaynak: Google Play Payments policy ve Android Publisher API docs.
- GitHub Actions, Pages deployment, Edge Function deployment, gerçek satın alma veya canlı test başlatılmadı. Kaynak kontrolü yapılacak; runtime doğrulaması yapılmadı.
- Portal commits: `3c9a01bd`, `0cd9a594`, `af932066`, `59b3ddd2`, `fa5f629d`, `0fc7c5dd`. Game integration contract commit: `0ebdc440`.


## 2026-12-26 — Purchase verification hardening
- Corrected the Edge Function CORS allowlist to the user-confirmed canonical portal origin `https://ochre-foundry.pages.dev`; retained `https://kokvara-oath.pages.dev` and removed the misspelled `https://ochre-foundry.pages.dev` origin.
- Extracted origin and Google acknowledgement guards into `purchase-verification.mjs`; added focused Node tests in `purchase-verification.test.mjs`.
- Fixed purchase acknowledgement reporting: after verified transaction/entitlement writes, an unsuccessful Google Play acknowledgement now returns HTTP 502 with `google_purchase_acknowledgement_pending` and `retryable: true`, rather than HTTP 200 with `acknowledged: false`. The writes remain idempotent, so the client can retry and the function re-reads provider state.
- Updated architecture and verification contract to consistently document Google Play `productsv2.getproductpurchasev2`, root-level `obfuscatedExternalAccountId`, and retry behavior.
- Commits: `4087f648` helper, `61fff9fb` tests, `71382ed0` Edge Function fix; documentation and memory commits follow.
- Verification: focused Node tests passed (5/5). Supabase project `uwzkkwzchgqrbhpgaott` is ACTIVE_HEALTHY, but `list_edge_functions` returned an empty list. The purchase verification function is not deployed. Provider credentials / product identifiers remain unconfigured; no production purchase flow is claimed.
- No GitHub Actions workflow, Pages deployment, Supabase Edge Function deployment, or live purchase test was started.


## 2026-12-26 — Godot Ochre purchase client handoff
- Kokvara Oath `main` now contains the first client-side entitlement integration: `scripts/ochre_purchase.gd`, `VeyrathPurchase` autoload, account-panel license status/refresh, and authenticated calls to this portal's `ochre-verify-store-purchase` endpoint.
- The client reads only the signed-in user's active platform-scoped lifetime entitlement. The development build is not purchase-locked.
- Native Steamworks ticket and Android Google Play BillingClient bridges are still absent; this client accepts real provider proofs but does not fabricate them.
- Five source-contract tests were added to the game repository but have not been executed. No Godot parser/runtime, device, Steam, purchase, or live Edge Function test is claimed.
- Game repo commits: `77ef94f0` service, `ba4706e3` account UI, `ded9c7e5` autoload, `64b6b157` project memory. Portal Edge Function remains undeployed; Supabase function listing was empty at the latest check.


## 2026-12-28 — SEO audit correction batch
- OpenSEO audit reviewed: 5 pages crawled, Lighthouse desktop/mobile completed. The audit found canonical/sitemap hostname mismatches, a stale games redirect, a legacy Veyrath 404 page, short founder profile copy, homepage contrast and language-toggle naming issues, a Kokvara hero image LCP bottleneck, and an unindexed platform entry page.
- Canonical production hostname is the user-confirmed `https://ochre-foundry.pages.dev/`. Updated sitemap, robots sitemap directive, Kokvara Oath canonical/Open Graph/Twitter/JSON-LD URLs, founder canonical/structured data, platform canonical/metadata, and README references to this exact host.
- Removed the obsolete `/games/` sitemap entry and corrected its redirect target from the nonexistent homepage `#games` anchor to the existing `#worlds` section.
- Made the public platform entry page indexable with canonical and social metadata; the private `/account/` page remains `noindex,nofollow`.
- Expanded founder profile copy using only the confirmed Founder & Game Director role and existing studio/game direction. Rebranded the 404 page to Ochre Foundry and removed its legacy Veyrath styles/canonical.
- Improved homepage footer text contrast, matched visible EN/TR labels to their accessible names on the homepage and platform, added intrinsic logo dimensions on the homepage, and preloaded the Kokvara hero background image at high priority to reduce discovery delay.
- Source changes are isolated on branch `seo/complete-audit-fixes`; all commits use `[skip ci]`. No GitHub Actions run, Cloudflare deployment, or production merge was started.
- Remaining validation: live deployment and refreshed Lighthouse/SEO crawl are pending approval; image bytes have not been recompressed (the current PNG remains approximately 1.4 MB); the Supabase Auth BroadcastChannel lifecycle now calls the documented `client.auth.dispose()` on `pagehide` and recreates the client after BFCache `pageshow`; this remains source-level until re-audited. The Supabase SDK is now injected only when a stored player session exists or a visitor submits the sign-in form, avoiding its initial download for anonymous visitors. The remaining platform console exception still requires browser-level diagnostics. `AGENTS.md` and `PROJECT_MEMORY.md` were not present at the repository root; this website's existing project memory is `SITE_MEMORY.md`.


- 2026-12-28: Owner approved the SEO correction batch. PR #7 was squash-merged into `ochre-foundry-portal` as `d1459472f6e0cdb2b7d48fccc766a3e9d30d4b42`. Live OpenSEO scrape confirmed the corrected root, founder, platform and sitemap metadata/URLs are being served. A follow-up live QA pass found remaining items: mobile Kokvara hero still attempted to preload a 1.4 MB PNG; homepage footer contrast needed a stronger explicit color; decorative studio marks needed intrinsic dimensions; game/platform brand links had accessible-name overrides that omitted visible subtitles; founder profile needed more substantive project/creative-direction context. Follow-up branch `seo/final-live-qa` removes the game/platform brand overrides, strengthens footer contrast, adds intrinsic logo dimensions, expands founder content, limits the large hero preload to desktop, and uses gradient/vector composition on mobile so the 1.4 MB desktop raster is not downloaded on small screens. The second pass passed 18/18 source-level checks and was squash-merged into `ochre-foundry-portal` as `dce928022674e5e367bad7e43a34a749f3bbf680`. A further CSS cascade review found that later Kokvara stylesheets reintroduced the large raster background after the first mobile override; the final mobile override is therefore appended to the last game stylesheet, and the preload is restricted to desktop. The homepage brand accessible-name override was also removed. `PROJECT_MEMORY.md` and `AGENTS.md` are absent at repository root; `SITE_MEMORY.md` remains the binding website memory.

- 2026-12-28: Final cascade correction prepared on `seo/final-cascade-fix`: homepage brand link now derives its accessible name from visible text; the mobile Kokvara hero override is placed in the last-loaded game stylesheet so later CSS cannot restore the 1.4 MB raster background. Desktop retains the original hero image. 18/18 source checks passed. This final correction was squash-merged into `ochre-foundry-portal` as `1f051f0ff7f3a350174ee2352041a956d0f9479e`; a fresh Lighthouse audit still showed the 1.4 MB hero PNG being downloaded on mobile, so a last mobile-specific patch removes the preload entirely and applies a final `!important` gradient-only background override below 900px. The desktop raster remains available on larger screens.

- 2026-12-28: Final mobile-image patch prepared on `seo/mobile-image-final`: removed the hero PNG preload completely, applied a last-loaded `!important` gradient-only background below 900px, and aligned the game brand accessible name with both visible title lines. PR #10 was squash-merged into `ochre-foundry-portal` as `1f12e023b4be1fed06c9b5a483d6ccef2b7c5d03`. The latest live Lighthouse audit confirmed mobile performance 100 for the Kokvara page (LCP about 1.12 s); the page-level crawl reports only the intentionally private `/account/` route as noindex. A final localization-script check found that the game page reintroduced the old brand aria-label and old meta description after page load; branch `seo/final-game-brand-a11y` removes that runtime override and synchronizes TR/EN descriptions. The final localization fix passed JavaScript syntax checks and was squash-merged as `f1a27e6798e3bc327d346c5780f2872672745845`. It removes the runtime brand aria-label override and synchronizes the Turkish and English meta/Open Graph descriptions. The latest complete audit before this final localization merge recorded only the intentionally private `/account/` route as noindex; Lighthouse showed 100/100 mobile performance for the homepage, founder page, Kokvara page and platform, with Kokvara mobile LCP about 1.12 s. The post-merge audit `3a65b689-dc86-4091-afa4-1e3b273a3c27` completed its 5-page crawl. It reports only the intentionally private `/account/` route as noindex; all five public pages return HTTP 200, are indexable and are listed in the sitemap. Lighthouse completed 7/10 device-page checks; 3 checks were refused because the free OpenSEO account had only 1 credit remaining while each needed about 7. Completed results: homepage desktop 100, founder mobile 100, Kokvara mobile 100 (LCP about 1.12 s), platform desktop 100; other completed checks included account desktop 100/mobile 99. One platform mobile sample returned 81, so its score should be treated as a variable measurement rather than a final stable baseline. Do not spend or top up credits without owner instruction.


## 2026-12-28 — Founder entity consistency for search engines
- Confirmed public founder name: **Ufuk Yusuf Bükük**, title **Founder & Game Director**.
- Homepage author metadata now identifies the confirmed founder; homepage `Person` JSON-LD includes a concise factual description and `mainEntityOfPage` pointing to the founder profile.
- Founder-page `Person` JSON-LD now uses the same name, role, description, canonical profile URL and `worksFor` organization relationship. Removed studio-owned social accounts from `Person.sameAs`; these remain exclusively in `Organization.sameAs` so brand profiles are not misrepresented as personal accounts.
- Source changes prepared on branch `ochre-founder-entity`. Search Console indexing requests still require an authenticated owner/full-user session; no such request, production deployment, or Actions workflow was performed in this change.

- Added Google-supported `ProfilePage` structured data to `/founder/`, with the existing `Person` as its `mainEntity`. This accurately identifies the page as a single-person founder profile; no personal social URLs or unsupported credentials were invented.


- 2026-12-28: Verified the authenticated GitHub developer account `https://github.com/ufukyusufbukuk` (account ID 361752753) belongs to the connected project owner. Added it to the founder `Person.sameAs` graph on the homepage and founder profile, and added a visible GitHub link to the founder profile. Kept studio-owned social profiles exclusively under `Organization.sameAs`. Changes are isolated on `ochre-founder-entity`; no merge, deployment, indexing request, or Actions workflow was started.

- 2026-12-28: The connected GitHub account login was changed to `ufukyusufbukuk` (same account ID 361752753). Updated the founder's personal GitHub `sameAs` URL on both homepage and founder profile, and updated repository-owner references in this memory. Existing GitHub repository/profile URLs redirect automatically; no Actions workflow, PR merge, production deployment, or Search Console request was started.


## 2026-12-28 — Homepage visual presence and CTA refinement
- Kullanıcı geri bildirimi: ana sayfa fazla boş görünüyor ve CTA butonları yeterince güçlü/premium değil.
- Yeni `site/assets/ochre-presence-refinement.css` katmanı eklendi. Masaüstü/tablet hero alanı mevcut Kokvara Oath sanatını daha sinematik kırpım ve kontrollü kontrast katmanlarıyla kullanır; mobilde yaklaşık 1.4 MB ana görsel indirilmez, hafif gradient kompozisyon korunur.
- CTA butonlarına daha belirgin bakır/kehribar yüzey, iç çerçeve, sol ışık çizgisi, derinlik gölgesi ve kontrollü hover geçişi eklendi. Navigasyondaki oyuncu hesabı bağlantısı görsel CTA olarak ayrıştırıldı.
- Mevcut TR/EN metinler, SEO/JSON-LD, mevcut sayfa rotaları, hesap bağlantısı ve oyun sayfası korunmuştur. Yeni ücretli varlık veya takip betiği eklenmedi.
- Değişiklikler `site/visual-presence-cta-refinement` dalında hazırlanıyor. Henüz PR açılmadı/merge edilmedi; Cloudflare dağıtımı ve canlı görsel QA yapılmadı. Actions başlatılmadı.


## 2026-12-28 — Motion, navigation and Ochre ID email diagnostics
- Kullanıcı geri bildirimi: ana sayfa ve menüler daha hareketli/premium olmalı; Ochre ID girişinde e-posta ulaşmıyor ve giriş tamamlanamıyor.
- Supabase Auth logları incelendi. 2026-12-28 16:20:11Z ve 17:36:51Z isteklerinde `POST /auth/v1/otp` HTTP 500 / `unexpected_failure` kaydedildi; SMTP sunucusu `535 5.7.8 Username and Password not accepted` yanıtı verdi. Bu, frontend formundan ziyade Gmail SMTP kimlik doğrulama ayarının bozuk olduğunu kanıtlıyor. Mevcut Supabase connector'ında SMTP secret/config güncelleme işlemi bulunmadığından parola değiştirilmedi; gizli bilgi istenmedi veya repoya yazılmadı.
- `site/assets/ochre-id.js`: Supabase CDN yüklenemezse artık form sessizce bozulmak yerine açık durum mesajı gösterir. OTP isteği try/catch ile korunur; 429, redirect allowlist ve 5xx/SMTP hataları farklı ve doğru kullanıcı mesajları verir. Başarısız isteklerde e-postanın gönderildiği iddia edilmez.
- Yeni `site/assets/ochre-motion-menu.css`: açılış atmosferi, logo watermark, başlık/içerik girişleri ve showcase görseline düşük yoğunluklu hareket; CTA ışık geçişi; mobil fullscreen menüde kademeli bağlantı animasyonları; masaüstü navigasyon alt çizgileri; hesap ve Passport menülerinde iyileştirilmiş etkileşimler. Reduced-motion tercihi korunur.
- Ana sayfa mobil menüsüne klavye odak döngüsü, Escape ile kapatma, ilk bağlantıya odaklanma ve odak geri yükleme eklendi. Hesap sayfasına aynı motion/navigation katmanı bağlandı.
- Değişiklikler PR #13 dalında kaynak düzeyinde hazırlanıyor. Gerçek SMTP gönderimi, tarayıcı/cihaz QA, canlı Pages dağıtımı ve e-posta teslim testi henüz yapılmadı. Actions başlatılmadı.

- Auth error classification was extracted to `site/assets/ochre-auth-errors.mjs` and covered by `tests/ochre-auth-errors.test.mjs`. The focused Node built-in test run passed 5/5 (SMTP 500, email rate limit, redirect allowlist, generic fallback, TR/EN message). The account script now loads as an ES module and imports the tested classifier. This is unit-test verification only; browser/session and SMTP delivery remain unverified.


## 2026-12-29 — Ochre ID e-posta bağımsız kimlik arayüzü (PR #13)
- Yeni hesap akışı kullanıcı adı/parola olarak yeniden tasarlandı; e-posta/SMS istenmiyor. Arayüzde giriş, kayıt, kurtarma kodu ve eski hesap geçiş sekmeleri; parola görünürlüğü, TR/EN durumları ve mobil uyumlu güvenlik alanı eklendi.
- Passport güvenlik alanına eski hesabı mevcut auth user ID'sini koruyarak yükseltme, parola yönetimi ve 10 tek kullanımlık kurtarma kodu oluşturma/kopyalama/TXT kaydetme ekranı eklendi.
- Yeni UI yardımcı modülü ve Node testleri eklendi. Backend migration ve Edge Function kaynakları ayrı committe eklenecek.
- Üretim Supabase şeması/fonksiyonları, Cloudflare production deploy, GitHub Actions ve gerçek tarayıcı/cihaz görsel QA henüz değiştirilmedi/başlatılmadı.


## 2026-12-29 — Ochre ID e-posta bağımsız backend (PR #13)
- Kullanıcı adı/parola sistemi için additive SQL migration ve ochre-id-auth Supabase Edge Function kaynakları eklendi. Yeni hesaplar dahili .invalid Auth alias'ı kullanır; SMTP, e-posta sağlayıcısı, alan adı veya SMS gerekmez.
- ochre_auth_handles kullanıcı adı → Auth giriş tanımlayıcısını, ochre_recovery_codes tek kullanımlık kodların SHA-256 hash'lerini, ochre_auth_rate_limits ham IP yerine hash'lenmiş istek parmak izlerini tutar. Üç tabloda RLS açık ve anon/authenticated erişimi iptal; yalnızca service_role kullanır.
- consume_ochre_recovery_code SECURITY INVOKER ve service_role ile sınırlı atomik kod tüketimi; consume_ochre_auth_rate_limit temel uç hız sınırı sağlar.
- Eski kullanıcılar silinmez/değiştirilmez. Aktif oturumlarıyla kullanıcı adı ve parola ekleyebilir; mevcut auth user ID ve oyun verileri korunur. Legacy e-posta+parola girişi geçiş için kalır.
- Gerçek e-posta/telefon sahipliği doğrulanmaz. Parola ve bütün kurtarma kodları kaybedilirse hesap kurtarılamaz.
- Migration ve Edge Function yalnızca PR dalında kaynak olarak bulunur; üretim veritabanına uygulanmadı/fonksiyon deploy edilmedi. PR merge, Cloudflare deploy, Actions ve gerçek browser/device QA bekliyor.
- Supabase security advisor leaked-password protection ayarının kapalı olduğunu bildirdi; mevcut araç bağlantısı bu Auth ayarını değiştiremiyor. Üretim öncesi ayrıca etkinleştirilmeli.


## 2026-12-29 — Ochre ID auth güvenlik işaretleri ve hata akışı
- Dahili .invalid Auth adreslerinin gerçek e-posta doğrulaması olarak yorumlanmaması için yeni kullanıcılar app_metadata.auth_mode=ochre_username_password ve email_is_synthetic=true ile işaretlenir. Mevcut hesap yükseltmesinde gerçek e-posta korunur; e-posta olmayan anonim kullanıcılar için email_is_synthetic=true olur.
- Edge Function kaynağı sade JavaScript sözdizimine alındı; Edge Runtime TypeScript giriş dosyası olarak çalıştırabilir. İstemci public invoke çağrısında apikey yanında anon bearer header da gönderir.
- Parola kurtarma sonrasında oturum oluşturulamazsa kullanıcı yeni parolayla normal giriş ekranına yönlendirilir. Kurtarma/hesap hata mesajları genişletildi.
- Bu düzeltmeler yalnızca PR kaynak dalındadır; migration/function üretime deploy edilmedi.


## 2026-12-29 — İlk oturumda kurtarma kodu kurulumu
- Yeni kayıt ve eski hesap yükseltmesi tamamlandığında 10 tek kullanımlık kurtarma kodu otomatik oluşturulup Passport güvenlik alanında gösterilir. Kullanıcı doğrudan kodları kaydetme alanına yönlendirilir; üretim başarısızsa elle yeniden deneme düğmesi kalır.
- Böylece e-posta/telefon kanalı olmayan hesapta ilk oturumdan itibaren kurtarma yolu kurulmuş olur. Kodlar sunucuda yalnızca hash olarak saklanır ve kullanıcıya tekrar gösterilmez.


## 2026-12-29 — Kayıt/kurtarma kötüye kullanım sınırı
- Kayıt hızı artık kullanıcı adı başına değil, kaynak IP parmak izi başına sınırlandırılır: aynı kaynaktan 24 saatte en fazla 5 yeni hesap. Giriş ve kurtarma denemeleri kullanıcı adı + IP parmak iziyle ayrı sınırlandırılır.
- Kurtarma kodu yenilemede yeni grup başarıyla yazılmadan eski kodlar silinmez; eski grubun temizliği başarısız olursa yeni grup da geri alınır. Böylece kullanıcıya gösterilmeyen kodların etkin kalması önlenir.


## 2026-12-29 — Ochre ID stil katmanı sıralaması
- Yeni Ochre ID form ve güvenlik stilleri, sayfanın genel portal ve motion katmanlarından sonra yüklenerek hesap ekranında son söz sahibi olacak şekilde sıralandı. Diğer sayfa ve menü stilleri korunur.


## 2026-12-29 — Ochre ID / Player Hub kapsam düzeltmesi
- Kullanıcı Google Authenticator/MFA eklenmesini istemedi; gelişmiş sistem ve görsel tasarım talebinin yanlışlıkla MFA'ya indirgenmesi düzeltildi. TOTP/MFA kapsam dışıdır; bu yönde üretim ayarı veya migration uygulanmadı.
- MFA denemesiyle eklenen HTML/JS/CSS/test değişiklikleri geri alındı. Odak, Ochre ID, Passport ve Player Hub'ın ortak kullanıcı deneyimi ve gerçek işlevlerinin geliştirilmesidir.
- Player Hub giriş kapısı eski e-posta magic-link akışından çıkarılarak Ochre ID kullanıcı adı/parola Edge Function akışıyla birleştirildi. E-posta/SMS gerektirmez; mevcut Supabase oturum depolamasıyla aynı kimlik oturumu kullanılır.
- Player Hub ana ekranına gerçek profil istatistikleri, son oyun oturumları, bulut kayıt sayısı ve hesap kısayolları; mağazaya arama/durum/platform filtreleri; kütüphaneye platform filtresi eklendi.
- Passport ve Player Hub görsel katmanları daha belirgin hiyerarşi, bakır detaylar, kart derinliği, responsive grid, mobil düzen ve reduced-motion desteğiyle yenilendi. Stüdyo ana sayfasının editorial/hero mikro-etkileşimleri de rafine edildi.
- Kaynak değişiklikleri PR #13 dalında. Merge, production migration/deploy, Actions ve canlı tarayıcı testi yapılmadı.

- Player Hub Auth lifecycle artık ilk ziyarette de her zaman oturum kontrolü ve auth-state listener kurar; ilk kez giriş yapan kullanıcıda oturum değişimi kaçırılmaz.


## 2026-12-29 — Site and Ochre ID information architecture simplification
- Kullanıcı geri bildirimi: stüdyo sitesi, Ochre ID ve ayrı Player Hub/Platform sayfası bir arada sunulduğunda yayın/hesap yapısı kafa karıştırıyor.
- Mimari sadeleştirildi: Ochre Foundry ana stüdyo sitesi olarak kalır; `/account/` tek Ochre ID oyuncu hesabı ve profil merkezi olarak konumlanır. Ayrı Player Hub/Platform rotası ürün olarak sunulmaz.
- Hesap sayfası üst gezinmesinden Platform bağlantısı kaldırıldı; marka alt etiketi PLAYER ACCOUNT olarak değiştirildi. Üst tanıtım metni Passport/Cloud/Play'i ayrı ürünler gibi sıralamak yerine tek hesap ve yönetim alanı olarak açıklar; beş parçalı ekosistem çipi kaldırıldı. Profil ve alt hesap bölümleri korunarak etiketleri sadeleştirildi.
- Eski `/platform/` bağlantılarını kırmamak için Cloudflare Pages `site/_redirects` dosyasına `/platform` ve alt yolları `/account/` adresine 301 yönlendiren kurallar eklendi. Sitemap'ten Platform URL'si çıkarıldı.
- Değişiklikler yalnızca `site/visual-presence-cta-refinement` PR dalında hazırlanıyor. Merge, production deploy, Supabase değişikliği ve Actions çalıştırılmadı. Tarayıcı/cihaz görsel QA henüz yapılmadı.

- Sadeleştirme doğrulaması: 9/9 kaynak kontrolleri geçti (hesap sayfasında Platform bağlantısı ve ayrı ürün rayı yok; hesap bölümleri korunuyor; Passport ürün markalaması kaldırıldı; eski `/platform/` rotası `/account/` adresine 301 yönleniyor; sitemap temiz; ana sitede hesap bağlantısı korunuyor). İlgili hesap arayüzü commit'i `833b8a1`; yönlendirme commit'i `db79e9f`. Bu doğrulama kaynak düzeyindedir; gerçek tarayıcı ekran görüntüsü/cihaz QA, Pages deploy ve Actions çalıştırması yapılmadı.


## 2026-12-29 — Edge Function gateway configuration audit
- Supabase project `uwzkkwzchgqrbhpgaott` was inspected read-only. The new Ochre ID auth tables and RPCs are absent from production; migration `20261229183000_ochre_id_username_auth` is not applied. No Edge Functions are currently deployed in the project.
- Security Advisor still reports leaked-password protection disabled; this must be enabled before production rollout.
- Supabase documentation confirms that requests using the new `sb_publishable_` key cannot rely on the gateway's JWT verification. Added `supabase/config.toml` on the PR branch with `[functions.ochre-id-auth]` and `verify_jwt = false`; the function remains responsible for handling signed-out registration/login. This is a source configuration change only and has not been applied to the hosted project.
- Config commit: `cee14e422ada4607591df0e231283daee03c9ef9`. No SQL migration, Edge Function deployment, PR merge, Cloudflare deployment, Actions workflow, or live account test was performed.


## 2026-12-29 — Production database migration applied (Ochre ID backend)
- With owner approval, additive migration `ochre_id_username_auth` was applied to Supabase project `uwzkkwzchgqrbhpgaott`. Supabase recorded migration version `20261228221740`.
- Created `ochre_auth_handles`, `ochre_recovery_codes`, and `ochre_auth_rate_limits`, plus `consume_ochre_auth_rate_limit` and `consume_ochre_recovery_code`. Existing `auth.users` rows and user IDs were not modified; no existing player data was migrated or deleted.
- Post-migration SQL verification passed: all three tables have RLS enabled; anon and authenticated roles have no SELECT privilege; service_role has SELECT; both RPCs are SECURITY INVOKER (not SECURITY DEFINER), cannot be executed by anon/authenticated, and are executable by service_role.
- The `ochre-id-auth` Edge Function has NOT been deployed. Production rollout remains blocked until Supabase Auth leaked-password protection is enabled; the connected Supabase tools expose no Auth configuration update action. The function must later be deployed with gateway JWT verification disabled as declared in `supabase/config.toml`, then registration/login/recovery must be tested before the website PR is merged/deployed.
- No PR merge, Cloudflare deployment, GitHub Actions run, or live account creation/login was performed.


## 2026-12-29 — Ochre ID Edge Function pre-deployment hardening
- Reviewed the complete `ochre-id-auth` Edge Function before deployment. Found that rate limiting trusted the leftmost `X-Forwarded-For` value, which callers can spoof by prepending a fake address.
- Updated rate-limit identity to use only Cloudflare's `cf-connecting-ip` header on the hosted Supabase Edge Function ingress. Missing/oversized trusted IP now fails closed; no fallback to `X-Forwarded-For` or a shared `unknown` bucket.
- Added explicit rejection for non-object JSON request bodies.
- Added Node tests covering trusted-IP-only behavior and JSON body validation. Tests were committed but not executed in CI because the user has not issued the required `PİPELİNE BAŞLAT` instruction.
- Current branch includes commits `b33efb8`, `65f06cc`, and `8a463dc` for these changes/tests.
- The Edge Function remains intentionally undeployed. Supabase Security Advisor still reports leaked-password protection disabled, and the available connected Supabase actions expose no Auth configuration update or Management API token. Do not deploy the public registration/login endpoint until this setting is enabled and verified. No GitHub Actions, PR merge, or Cloudflare deployment was started.

## 2026-12-29 — Free compromised-password screening for Ochre ID
- Added `supabase/functions/ochre-id-auth/password-check.mjs`, which checks passwords against the free Have I Been Pwned Pwned Passwords range API using SHA-1 k-anonymity: only the first five hash characters leave the Edge Function; the full password and full hash are never sent. Requests use `Add-Padding: true`, a five-second timeout, and bounded/validated responses.
- The server now rejects compromised passwords during new registration, legacy-account claim/upgrade, recovery (before consuming the one-time recovery code), and authenticated password changes. Password changes now pass through the authenticated Edge Function instead of calling `supabase.auth.updateUser` directly from the browser.
- API/network/response failures fail closed with `password_check_unavailable`; the account UI explains both the compromised-password rejection and temporary service unavailability. Added bilingual privacy disclosure to the account page.
- This is an application-level mitigation for new/replacement passwords, **not** Supabase's native Leaked Password Protection and not a retroactive audit of existing passwords or sign-in-time screening. The native Supabase setting remains unavailable on the project's Free plan.
- Added tests for k-anonymity request shape, compromised and non-compromised results, padded zero-count entries, malformed/unavailable API responses, all server-side password-setting paths, recovery-code ordering, and frontend routing. The three isolated helper tests were run locally with Node.js v22.16.0 and passed (3/3). The full repository test suite and GitHub Actions were not run; the user has not issued `PİPELİNE BAŞLAT`.
- Source commits on `site/visual-presence-cta-refinement`: `7ee6838` helper; `887db94` helper tests; `c090d37` server enforcement; `37fe4a6` frontend password route; `634cd02` endpoint coverage tests; `c3f2541` fixture newline correction; `65cd9e4` bilingual disclosure.
- No Edge Function deployment, production Auth change, PR merge, Cloudflare deployment, or GitHub Actions run was performed. The new helper file must be included alongside `index.ts` when the Edge Function is eventually deployed.
- Additional pre-deployment gate discovered: the project's public Auth signup setting must be OFF so clients cannot bypass the Edge Function's password screening by calling Supabase `auth.signUp` directly. The Ochre ID registration path uses server-side `auth.admin.createUser`; verify this admin path with a controlled test after deployment. Current signup-toggle state is not readable through the connected Supabase tools and has not been verified. Existing sign-ins remain needed for legacy accounts.
- Updated PR #13 description to reflect the production migration, application-level Pwned Passwords mitigation, remaining signup-toggle gate, and exact verification/deployment limits. PR #13 remains open and unmerged; GitHub currently reports `mergeable: false`. Do not merge; investigate mergeability before any later merge decision.


## 2026-12-29 — GitHub Actions regression workflow
- Added `.github/workflows/ochre-id-tests.yml` with `workflow_dispatch` and pull-request triggers for portal/auth/test changes. It runs the repository's Node.js 22 test suite via `node --test tests/*.test.mjs`.
- Workflow source commit: `0163ca7072a2556e1d6e3db4f8dc38be5b4d2c2c`; follow-up trigger commit without a CI-skip marker: `d30eae6b0b00741c360cce6f1e743e2e34ef006c`.
- PR #13 head is now `d30eae6b0b00741c360cce6f1e743e2e34ef006c`; PR remains open/unmerged and GitHub currently reports mergeable=true.
- GitHub's commit-workflow-runs lookup returned no run for the workflow commit on either push or pull_request event. Therefore no Actions job has been verified as started and no test result is claimed. Check repository Actions enablement/workflow visibility and manually dispatch from the Actions page if no PR run appears.
- No Supabase Edge Function deployment, PR merge, or Cloudflare Pages deployment was performed. Supabase Auth "Allow new users to sign up" remains unverified; do not deploy the public auth function until that bypass-prevention gate is confirmed.


## 2026-12-29 — PR #13 CI doğrulaması tamamlandı
- GitHub Actions workflow ID `472195095`, PR #13 için `pull_request` event'iyle Run `52400634669` oluşturdu ve `success` ile tamamlandı.
- Job: `Node.js regression suite`; Node.js `22.24.0`; komut: `node --test tests/*.test.mjs`.
- Job logu doğrulandı: **21 test geçti, 0 başarısız, 0 atlandı**. Bütün job adımları başarılı.
- Checkout edilen PR merge ref: `cd1a59c56cd168233bc7bb363e9eabe400783ec8` (PR head `d30eae6b0b00741c360cce6f1e743e2e34ef006c` ile base `0d8de1883fb0970d30f046e6f83e264addcd032c` birleşimi). Daha sonra eklenen mevcut PR head `06d22560995743de8ce0c1134f8ea2d99433aef5` yalnızca bu bellek dosyasını değiştirdi; test edilen uygulama/test kaynakları değişmedi.
- Ayrı hedef dal push run `52401044964` da başarılıdır; ancak PR kodunu doğrulayan çalışma `52400634669` numaralı PR run'ıdır.
- PR #13 açık ve birleştirilmemiştir; GitHub son kontrolde `mergeable=false` döndürdü. Bu doğrulama merge onayı değildir. Supabase Edge Function deploy, Cloudflare Pages production deploy veya PR merge yapılmadı.
- Supabase Auth `Allow new users to sign up` ayarı doğrulanmadığı için public auth Edge Function deploy kapalı kalmalıdır.

## 2026-12-29 — Actions regression workflow activated on portal branch
- Installed `.github/workflows/ochre-id-tests.yml` directly on `ochre-foundry-portal` so GitHub can recognize the workflow for PR updates targeting this branch. The workflow supports manual dispatch, PR changes, and pushes to the portal branch.
- Workflow installation commit: `02449452ed6bc38fcf24fb8ab094dd36ae97e53b`.
- GitHub confirmed workflow ID `472195095` is active. Push run `52401044964` completed with conclusion `success`; its only job, `Node.js regression suite`, passed all steps including `node --test tests/*.test.mjs`. The Actions API exposed step-level success but not the test count/output log, so no test count is recorded.
- PR #13 remains open and unmerged. No merge, Cloudflare Pages deployment, Supabase Edge Function deployment, or production auth rollout was performed.


## 2026-12-29 — PR #13 regression CI result
- PR workflow run `52400634669` completed successfully for `pull_request`. Job `Node.js regression suite`, Node.js `22.24.0`, command `node --test tests/*.test.mjs`: **21 passed, 0 failed, 0 skipped**. All job steps succeeded.
- The tested checkout was merge ref `cd1a59c56cd168233bc7bb363e9eabe400783ec8`, combining PR head `d30eae6b0b00741c360cce6f1e743e2e34ef006c` with base `0d8de1883fb0970d30f046e6f83e264addcd032c`. The later PR head `06d22560995743de8ce0c1134f8ea2d99433aef5` changed only `SITE_MEMORY.md`; application/test source remained unchanged.
- Separate target-branch push run `52401044964` also succeeded. PR #13 remains open/unmerged; GitHub currently reports `mergeable=false`. No merge, Cloudflare production deployment, or Supabase Edge Function deployment occurred. Public auth function remains blocked until Supabase Auth `Allow new users to sign up` is verified OFF.


## 2026-12-29 — Portal branch synchronization and conflict resolution
- PR #13 branch was synchronized with target branch commit `80eb9e6ede3d97ca73ed6e6bbaae5c610c1cb72f` using a two-parent merge commit. No production branch was changed by this operation.
- Resolved the duplicate-add conflict in `.github/workflows/ochre-id-tests.yml` by retaining the target branch workflow, including its push, pull_request and workflow_dispatch triggers.
- Preserved the PR branch's existing project history and memory, and incorporated the target branch's Actions/CI result records into this file.
- This synchronization is not a PR merge. The PR must run its regression workflow again and GitHub mergeability must be rechecked. No Cloudflare deployment or Supabase Edge Function deployment was performed.


## 2026-12-29 — PR #13 base synchronization and post-sync CI
- Resolved the branch divergence with a two-parent merge commit: `4b9ea9b7844a0928947f67cdcbb6d70cfcf6a5eb`. Parents: PR branch `afdcc25ef6a475ca86671b3f747ca41e7d5e65eb` and target branch `80eb9e6ede3d97ca73ed6e6bbaae5c610c1cb72f`.
- The duplicated workflow file was resolved in favor of the target-branch version, preserving `workflow_dispatch`, `push`, and `pull_request` triggers. The PR's project-memory history was preserved and target-branch CI records were incorporated.
- GitHub compare now reports PR branch `ahead_by=61`, `behind_by=0`; mergeability recalculated to `mergeable=true` (initial transient state was `unknown`, then `unstable` while CI ran).
- Post-synchronization PR Actions run `52401716438` completed `success`: Node.js 22, `node --test tests/*.test.mjs`, **21 passed, 0 failed, 0 skipped**; every job step succeeded.
- PR #13 remains open and unmerged. No Cloudflare Pages production deployment and no Supabase Edge Function deployment occurred.
- Supabase project `uwzkkwzchgqrbhpgaott` is active; no Edge Functions are deployed. Security Advisor reports native leaked-password protection disabled (warning) and the three intentionally server-only auth tables with RLS/no policies (info). Connected Supabase tools do not expose a way to read or change Auth's `Allow new users to sign up` toggle. This setting remains unverified; do not deploy the public auth Edge Function until signup bypass is prevented and verified.


## 2026-12-29 — PR #13 merged; production rollout gated
- Owner explicitly approved merging PR #13 and deploying. PR #13 was squash-merged into `ochre-foundry-portal` (not the repository default branch `main`) as commit `cae64b68587bbccf4bded28aaea67763398c0ca8`. GitHub confirms PR state `closed`, `merged=true`, and merge commit SHA matches.
- PR regression CI run `52401716438` passed on the pre-merge synchronized source commit `4b9ea9b7844a0928947f67cdcbb6d70cfcf6a5eb`: Node.js 22, `node --test tests/*.test.mjs`, 21 passed, 0 failed, 0 skipped. The only subsequent PR-head change before merge was the `SITE_MEMORY.md` documentation commit `8f1d121c7e53d07d07b516bcc861b8e4da746f00`; application/test source was unchanged.
- Cloudflare Pages production deployment is **not verified and was not directly invoked**. The connected tools expose no Cloudflare Pages deployment integration. The repo's `wrangler.toml` targets Pages project `ochre-foundry` with output `./site`; do not infer that the production domain updated merely because the Git branch was updated. Live URL/browser verification is still pending.
- Supabase Auth `Allow new users to sign up` remains unverified because the connected Supabase integration cannot read or change this setting. Do not deploy the public `ochre-id-auth` Edge Function until direct public signup bypass is prevented and verified. No Supabase Edge Function was deployed.


## 2026-12-29 — Ochre Foundry visual finish pass
- Added `site/assets/ochre-visual-finish.css` as the final homepage stylesheet and loaded it after the existing motion/menu layer in `site/index.html`.
- Refined hero text contrast and scale, header and navigation states, section rhythm, studio editorial columns, full-bleed Kokvara showcase overlays, journal hierarchy, founder/contact surfaces, and footer links.
- Added explicit narrow-screen spacing/tap-target adjustments and disabled expensive hero/showcase/CTA animation on touch and reduced-motion devices. Preserved bilingual data attributes, routes, account behavior, existing copy, image assets, and the `./site` Pages output.
- Source commits: `52fea073b054ba94c0fc3addbfd343008348db4a` (new CSS), `2793c7d221efa6935c4e41cffb15d3a6e1c7b450` (stylesheet link). No GitHub Actions workflow was started. Cloudflare deployment and exact 1440×1000 / 390×844 screenshot verification have not yet been run; production visual effect is therefore not claimed as verified.


## 2026-12-29 — Visual finish publication trigger
- The owner requested the Ochre Foundry homepage appearance to be corrected. After committing the isolated final CSS layer and its stylesheet reference, a follow-up source commit without a CI-skip marker was created so the configured branch automation can process the visual update.
- This is not evidence of a successful Cloudflare deployment. Verify the GitHub Actions and Cloudflare Pages results, then confirm the live CSS asset and browser rendering before marking the visual correction complete.


## 2026-12-29 — Homepage art direction rebuilt
- Replaced the accumulated homepage styling stack with one dedicated stylesheet, `site/assets/ochre-homepage.css`. The previous homepage had a large inline style block plus five overlapping external CSS layers; repeated overrides produced inconsistent spacing, typography, cards, button treatments, and decorative effects.
- Removed the homepage inline CSS and all five stacked stylesheet links. The homepage now loads one focused stylesheet and preloads the Kokvara hero artwork. Other account/game pages retain their own stylesheets; only the homepage entrypoint changed.
- New art direction: restrained dark steppe palette, clear editorial typography, full-bleed hero artwork, consistent section rhythm, unboxed studio principles, separate Ulukayın landscape art in the Kokvara feature, quiet journal/social layout, minimal founder/contact sections, and a simplified responsive menu. Hero line-height was corrected to avoid clipping Turkish glyphs.
- Previous `ochre-visual-finish.css` remains in the repository but is no longer loaded by the homepage.
- Source commits: `120e6e937731da87b7d0b504553e2f3baee358b0` (new stylesheet), `c88654eb401cd01068cb6f3258643f040bbcf6ed` (homepage refactor). The live site has not yet been verified to serve the new stylesheet; direct live fetch returned 404 for `/assets/ochre-homepage.css`. Do not call the redesign deployed until Cloudflare Pages publishes the source and live HTML/CSS are rechecked. Exact viewport and PNG QA remain outstanding.


## 2026-12-29 — Ana sayfa CSS yayın dalı düzeltmesi
- Canlı `https://ochre-foundry.pages.dev/assets/ochre-homepage.css` isteği 404 döndürüyordu. Production Pages dalı `ochre-foundry-portal` içindeki `site/index.html` dosyası bu CSS dosyasını çağırıyor, ancak aynı dalın `site/assets/` dizininde dosya bulunmuyordu. Dosyanın kendisi yalnızca başka bir refte (commit `120e6e9`) bulunuyordu.
- 15.4 KB'lık `site/assets/ochre-homepage.css` dosyası doğrulanmış kaynak commitinden alınıp doğrudan `ochre-foundry-portal` dalına eklendi. Kaynak commit: `91f77f0816415db0fffd56977479de30df407327`.
- Bu commit, Cloudflare Pages'in production branch ayarı `ochre-foundry-portal` ise otomatik dağıtımı tetiklemelidir. Canlı CSS yanıtı henüz tekrar doğrulanmadı; deployment tamamlanmadan düzeltme yayında sayılmayacak.


## 2026-12-29 — Ochre ID giriş ve kayıt arayüzü
- Kullanıcının isteğiyle yalnızca /account/ giriş/kayıt yüzeyi görsel olarak yenilendi. Yeni son katman site/assets/ochre-id-auth-visual.css, mevcut sayfanın sonuna yükleniyor.
- Giriş ve hesap oluşturma sekmeleri daha belirgin birincil seçenekler olarak; hesap kurtarma ve eski hesap erişimi daha sakin ikincil seçenekler olarak görsel hiyerarşiye alındı. Form alanları, parola gösterme kontrolü, ana işlem düğmesi, durum mesajı ve güvenlik bilgilendirmesi yeniden biçimlendirildi.
- Masaüstü/tablet/telefon kırılımları, 44px üzeri etkileşim alanları, klavye odak görünürlüğü ve reduced-motion davranışı eklendi.
- Supabase, Edge Function, kayıt/giriş/parola/kurtarma iş mantığı ve kullanıcı verileri değiştirilmedi. HTML'e yalnızca yeni CSS bağlantısı eklendi.
- Kaynak commitleri: e071fe9695b7b86a55ab00eb1503a9435de4327d (CSS), 4ad3ff64b31908618639128a4754db5ba0f7e721 (HTML bağlantısı). GitHub Actions manuel olarak başlatılmadı. Cloudflare canlı dağıtımı ve tarayıcı ekran görüntüsü henüz doğrulanmadı.


## 2026-12-29 — Homepage opening redesign (Navbar + Hero)
- User requested a staged cinematic redesign. This delivery is intentionally limited to the homepage navbar and hero; remaining sections are unchanged pending user review.
- Replaced the boxed header treatment with a fixed translucent editorial navbar, quiet wordmark, text-first links, borderless account link, language control, and 48px mobile hamburger target with fullscreen overlay. Existing menu JS selectors, language switch, keyboard focus loop, Escape handling, and destinations are preserved.
- Rebuilt the hero as a full-viewport image-led composition using the existing /assets/kokvara-hero-background.png, layered black gradients/vignette, bone-white serif headline, amber emphasis, glowing pill CTA, and unboxed arrow link. Removed hero eyebrow/section number styling from this opening.
- Added Tailwind CDN configuration with obsidian, ochre, bone, and editorial font tokens; custom CSS handles the precise art direction and responsive behavior. Existing sections, auth route, scripts, metadata, assets, and bilingual toggle remain unchanged.
- Source changes are isolated to site/index.html and site/assets/ochre-homepage.css. No deployment or Actions run was started. Live visual/browser QA remains pending; review the deployed page before extending the redesign.

- Tailwind follow-up: added actual responsive utility classes to the new header/hero and disabled Tailwind Preflight so its global reset cannot unintentionally restyle the untouched homepage sections. Commit: 59c0735a6c371259c31a985769901d61af0f57d7.
- Source validation after the final commit: unique HTML IDs; existing account route, language toggle, mobile menu controls, Escape handling, and all later section IDs retained; old hero number/eyebrow removed; reduced-motion CSS present. This is source-level validation only, not a rendered screenshot or production deployment check.


## 2026-12-29 — Homepage editorial sections redesign
- Continued the approved staged redesign beyond the opening. Reworked Studio, Kokvara Oath showcase, Development Journal, Founder, and Contact sections plus footer styling into borderless editorial layouts with generous whitespace, large serif typography, obsidian/amber/bone palette, and subtle reveal/hover motion.
- Removed visible 01/02/03 markers, slash labels, section eyebrow micro-labels, boxed cards, and divider borders from these sections. Kokvara is now a full-bleed Ulukayın landscape showcase using the existing 1920×1080 artwork, vignette masks, amber title treatment, in-development status, and unboxed arrow link.
- Preserved existing TR/EN data attributes, social URLs, game page route, founder route, contact Instagram destination, content claims, image source, footer links, and scroll reveal script. No auth/backend or other routes changed.
- Source commits: HTML f343f2aa0a701fd226d7b7785be086309bfc757d; CSS 793bbc57f2b94bf73ca87bf397a8dda638000921. No Actions workflow or Cloudflare deployment was started. Live browser screenshot/visual QA remains unverified.

- Source validation after the editorial pass: six homepage sections parse as complete section blocks; IDs are unique; no visible numbered section markers or eyebrow micro-labels remain in the redesigned sections; game/founder/contact destinations, bilingual attributes, mobile breakpoints, scroll reveal, and reduced-motion handling remain present. Validation is source-level only; no browser rendering or production rollout was performed.


## 2026-12-29 — Compact navigation and responsive interaction pass
- Replaced the oversized full-screen mobile link list with a compact left-side drawer. The drawer uses a blurred/dimmed backdrop, restrained panel header/footer, and two expandable navigation groups (Explore and Ochre Foundry). Existing section destinations and /account/ remain unchanged.
- Added accessible accordion state via aria-expanded/aria-controls, hidden panels, keyboard focus trapping across links and group controls, Escape handling, focus restoration, and language-aware group labels.
- Reduced mobile hero/section heading scales and body copy sizing; tightened desktop section rhythm and headline scale to reduce excessive empty space.
- Added tactile pressed-state scale feedback, CTA glow feedback, hover lift for pointer devices, and reduced-motion overrides.
- Source validation confirms two menu groups, matching controlled panels, drawer/backdrop CSS, compact link typography, responsive sizing, keyboard focus inclusion, and reduced-motion support. Browser screenshot QA and deployment were not performed; changes remain isolated to the portal branch.
- Source commits: 356794935441c2329b5138d196e5cfb12cff9d76 (homepage HTML), 3806d02274b17a25e03168601d276f409cb904b2 (homepage CSS).


- Follow-up interaction correction: the drawer backdrop is now a separate fixed button layer behind the panel, so taps outside the left panel close the menu. The backdrop itself carries the blur/dim effect; the panel remains sharp and opaque. Opening/closing toggles its hidden/visible state and preserves the existing focus restoration.
- Follow-up source commits: `8b5054f5d8c22fbb43ae40505e68721b936cfcd3` (backdrop behavior), `c35b80b83310a30a189faa39e991951520e2f90a` (backdrop layering).
- Latest source read-back confirms the drawer, backdrop button, two accordion groups, responsive typography and tactile button states. No production deployment or rendered screenshot has been performed.


## 2026-12-29 — Performance, Ochre ID and Kokvara page refinement
- Homepage performance: removed the runtime Tailwind CDN and its runtime config; removed utility-only classes already covered by the site's own CSS. The 1.4 MB Kokvara hero PNG is now preloaded only on desktop, while the mobile hero uses the existing 5.3 KB Ulukayin SVG instead of the large PNG. Removed the duplicate pseudo-element hero image layer and disabled nonessential touch-device animation.
- Ochre ID password policy: changed the user-facing minimum from 12 to 8 characters. The server still enforces the bcrypt 72-byte ceiling, but the interface now explains only the useful rule and gives a plain-language message if a password is too long. Passwords known to be compromised remain blocked by the privacy-preserving HIBP range check.
- Ochre ID interface: reduced the primary auth choices to Sign in / Create account; recovery and legacy-account access are secondary links. Removed technical security copy and section numbering. Removed the fixed grain filter on the account page and simplified the auth panel styling.
- Ochre ID loading: initial profile render now waits only for profile, game catalogue, cloud saves and entitlements. Friends, achievements and activity are requested after the first profile paint via requestIdleCallback (or a zero-delay fallback).
- Supabase state: the project had no deployed Edge Functions even though the required auth tables and RPCs existed. Deployed `ochre-id-auth` as ACTIVE version 1 (function ID `b307e8fb-337b-4d71-8368-6812937911f5`), with `verify_jwt=false` because the function validates authenticated actions itself while supporting unauthenticated registration/login. Deployment includes `index.ts` and `password-check.mjs`; function listing and source read-back confirm ACTIVE.
- Kokvara Oath page: reduced the main navigation to six relevant destinations; changed the hero actions to World / About instead of a download CTA before public release; replaced the external X-hosted Ulukayın image with the repository's local `kokvara-ulukayin-roots.svg`; updated the atlas to show all nine established region names (Ak Dağlar, Boz Orman, Kara Irmak, Kül Bozkırı, Ulukayın, Ak Tuz Düzlüğü, Kızıl Kıyılar, Kara Camlık, Taşkent) in Turkish and English. Unapproved region lore remains deliberately undescribed. Added a more open editorial layout with fewer boxed panels.
- Source commits: `d64d01f8` (password core), `428aa039` (Edge Function policy), `9d34ec2` (tests), `241d0188` (account HTML), `97d1ab2a` (account CSS), `dc20f064` (account JS), `35139395` (homepage HTML), `7c1fa367` (homepage CSS), `5c9205f4` (Kokvara HTML), `ffbb2eea` (region content), `8d3a9f9d` (bilingual atlas), `25b4de19` (Kokvara visual system), `2909e8cd` (initial atlas selection correction).
- Verification: database prerequisites exist; Edge Function is ACTIVE and its deployed source was read back. Source checks passed for the new password policy, two-tab account UI, deferred dashboard loading, mobile image suppression, local atlas art, nine region names, and JavaScript syntax for application modules. Full Node test-suite execution and rendered visual QA remain outstanding.
- Browser constraint: the available remote browser automation does not expose the Obscura app installed on the user's Android device. Chrome was not used; no Obscura visual verification is claimed. Cloudflare Pages is configured for automatic production deployments from this branch, but the latest deployment has not been independently confirmed in Obscura.


- Follow-up copy adjustment: the account-creation description now states the eight-character minimum directly. Commit: `846b25d2`.
- Final source verification: all application JavaScript modules and test-file syntax checks passed after module-import normalization; CSS brace checks passed; bilingual region keys 1–9, all nine region names, the two-tab auth UI, client/server password policy, and homepage mobile image suppression were confirmed. Boundary cases for ASCII, Turkish UTF-8 characters and emoji passed the policy checks. This is source-level validation only; it is not a substitute for running the complete Node test suite or visual browser QA.

- Mobile hero refinement: retained a lightweight landscape image on mobile using `kokvara-hero-landscape.svg` (5.3 KB), avoiding the 1.4 MB PNG without leaving the hero visually empty. Commit: `d4738825`.


## 2026-12-29 — Whole-site responsive and compact-viewport correction
- Owner reported severe desktop-mode layout failures in Chrome on Android: excessive empty space, overlapping header controls, inconsistent spacing and sluggish interaction. Scope expanded to the complete portal, not only the homepage.
- Added a final responsive-stability layer to each route's existing last-loaded stylesheet, avoiding an extra CSS network request:
  - Homepage: desktop navigation is now a true inline link row on wide screens; from 1100px down it becomes the same accessible left drawer used on mobile. Tablet editorial columns and section spacing are tightened. Short landscape viewports receive compact hero/section heights.
  - KOKVARA OATH: the six-link navigation becomes a compact dropdown at 980px and below; atlas/content grids and section rhythm adapt to tablet widths; short landscape hero spacing is reduced.
  - Founder page: hero collapses cleanly before the text/orbit columns become cramped; value columns and header wrap at appropriate widths.
  - Ochre ID: account intro and auth panel use a single readable column on tablet/desktop-mode widths; header links, auth tabs, passport navigation and password forms retain usable tap targets.
  - Player Platform: tablet widths use the existing off-canvas sidebar behavior rather than squeezing the fixed desktop sidebar; topbar and welcome area adapt to narrow/short viewports.
  - 404: vertical spacing adapts to narrow and landscape displays. /games/ canonical destination now points to the current ochre-foundry.pages.dev host.
- No account/auth backend, database, player data, game lore, assets or deployment configuration changed. No Actions workflow or Cloudflare deployment was started.
- Verification planned: CSS brace and breakpoint checks, source-route/link checks, and commit read-back. Obscura visual verification is still required; Chrome will not be used as a substitute.

- Performance follow-up: the 1.4 MB hero PNG preload is now restricted to widths above 1100px. At 1100px and below, including Android Chrome desktop mode, the hero uses the existing 5.3 KB landscape SVG. The homepage menu's focus restoration and resize-close breakpoint now match the 1100px drawer breakpoint.


- Responsive-pass source verification completed: **13/13 checks passed**. Verified balanced CSS blocks across all five affected stylesheets; desktop homepage inline navigation and 1100px drawer behavior; homepage focus/resize breakpoint alignment; tablet SVG delivery and desktop-only PNG preload; Kokvara Oath menu CSS/JS selector agreement; Founder/Ochre ID/Player Platform breakpoints and navigation hooks; final stylesheet order on account/founder routes; 404 compact-height rules; and the /games/ canonical host. This is source-level validation, not a rendered layout test.
- Remaining verification limits: no Obscura browser/screenshot integration is available in this chat, so no Obscura visual QA is claimed. Chrome was not used. The complete Node test suite was not run. No GitHub Actions workflow or Cloudflare deployment was started.


## 2026-12-30 — Controlled promotion to Cloudflare production branch
- The production site was stale because the verified site refresh lived on `corporate-portal-migration`, while Cloudflare Pages production tracks `ochre-foundry-portal`. These branches had diverged substantially; merging the feature branch wholesale would have imported unrelated launcher, Supabase, workflow and project changes.
- Created `production-portal-refresh` directly from the current `ochre-foundry-portal` production branch and promoted only the website tree (`site/**`) from the verified feature branch. No unrelated launcher, Supabase, workflow, Netlify or Wrangler configuration was copied.
- The promotion contains the studio homepage, local licensed Lorc wolf illustration, enlarged Kokvara tree artwork, updated founder presentation, studio-wide multi-genre copy, 60/30/10 theme, shared settings drawer and TR/EN localization, stable preview heading, account UI, site routes/data and static site assets.
- Source read-back checks passed for local wolf image, settings trigger/panel, cross-page language event, 108px preview mark, removal of the scroll-driven preview header handler, corrected logo viewBox, and multi-genre studio statement.
- The promotion branch is based directly on `ochre-foundry-portal` (zero behind) and currently contains only the website promotion. Next: run the portal contract workflow, open a PR to `ochre-foundry-portal`, merge only after checks pass, then confirm Cloudflare's automatic production deployment and inspect the live URL. Do not claim production is updated before the Cloudflare deploy is ready.


- Production promotion completed: PR #15 was squash-merged into `ochre-foundry-portal`; merge commit `cb2401cae2fc0f7bd46c0afc890e84d542a2ed38`. The merged production branch was read back and the local wolf asset, settings drawer, enlarged tree icon CSS, and multi-genre studio copy are present.
- Live Cloudflare Pages browser verification completed at `https://ochre-foundry.pages.dev/` (TinyFish run `178e425d-eb3a-4d53-a205-dc41595747bb`): deployment status SUCCESS. Passed: shared header, brand mark visible, Lorc wolf illustration and attribution, multi-genre copy, enlarged tree artwork, stable preview heading while scrolling, founder name shown once, settings categories/icons, TR→EN→TR language switching, all checked assets loaded, no visible console/runtime errors. Screenshot evidence: `https://i.imgur.com/vHqgC8M.png`. Mobile viewport was not tested.
- Founder-route QA reports a text-focused layout with no portrait photograph; the requested single-name treatment and clean layout pass. A founder portrait image remains a possible follow-up, not part of this production promotion.
- GitHub Actions run `52632198385` (run #49, Ochre ID and Portal Tests) executed 22 tests: 21 passed, 1 failed. The failing assertion is in `tests/ochre-id-auth-core.test.mjs` and checks that `site/assets/ochre-id.js` uses the server-side `invokeAuth("change_password", ...)` path rather than `client.auth.updateUser({ password })`. This is an account-security/auth implementation mismatch outside the visual site promotion; do not mark the full suite green. Live visual QA showed no browser/runtime errors. Investigate this security-path test separately before claiming CI fully green.


## 2026-12-30 — Preview tree mark and modal interaction correction
- Based only on the production branch `ochre-foundry-portal`; no broad visual redesign or unrelated application/backend changes.
- Corrected the Kokvara Oath preview artwork to use the exact original `assets/branding/kokvara-oath-icon.jpg` from the private Kokvara Oath repository (source blob SHA `e5edcdb4e7628a97767fb625dd8c408a5f17c32e`), copied byte-for-byte into the public portal at `site/assets/kokvara-oath-icon.jpg`. The custom Ulukayin SVG is not used for this preview. The original JPG is rendered with the same contained/drop-shadow treatment as the wolf mark and a 44×44 desktop / 38×38 mobile footprint matching the question-mark icon; `mix-blend-mode:screen` blends its dark JPG background into the existing tile without altering the source artwork.
- Settings drawer now locks the document at its current scroll position while open, restores the exact scroll position on close, closes when the settings trigger is pressed a second time, and keeps the background dimmed/blurred and non-scrollable. The panel itself remains independently scrollable.
- On the Ochre ID account route, the header account control now acts as a return-to-studio control rather than reloading the same account page, making the account destination reversible from its own header.
- Validation: 13/13 targeted source assertions passed, covering the original JPG asset path, image dimensions, 44px/38px icon sizing, desktop/mobile account return behavior, settings second-press close, fixed-body scroll lock/restoration, dimmed backdrop and panel scroll containment. JavaScript runtime/parser and Obscura visual verification remain unverified. No production merge or Cloudflare deployment has been performed.

- Follow-up correction after user clarification: the previous custom tree SVG was not the requested artwork. The exact JPG was fetched from the user-provided Kokvara Oath repository path, copied byte-for-byte into the portal repository, and substituted into the preview. It is styled like the existing wolf icon rather than redrawn or replaced with another tree asset.


## 2026-12-30 — Ulukayın mark transparency and portal interaction stability
- Preview tree now uses a same-origin SVG treatment around the exact original Kokvara Oath JPG. The filter suppresses the near-black photographic backdrop while preserving the tree artwork; the original source JPG remains unchanged.
- Shared Ochre Foundry header mark is constrained with centered contain sizing and visible overflow (44px desktop / 38px mobile) so the emblem is not cropped by the image box.
- Removed the full-page scale/filter effect when the game detail sheet opens. Transformed ancestors can establish containing blocks for fixed descendants and cause viewport/zoom interaction problems; the page now remains at its native scale.
- Reduced section switching to a short opacity state change and shortened the tab indicator movement to reduce repeated full-panel compositing during navigation.
- Runtime browser/Obscura screenshot QA is still pending; no production merge or Cloudflare deployment performed.


## 2026-12-30 — Fix Ulukayin transparency filter
- Corrected the preview SVG alpha matrix: the prior coefficients produced near-zero alpha for the entire image, making the tree disappear. The new matrix preserves RGB and computes alpha from image brightness, removing near-black background pixels while retaining the brighter tree artwork.
- Previous source-level validation did not test rendered alpha output; do not treat the icon as visually verified until browser screenshot QA confirms the result.


- 2026-12-30 — Kokvara Oath ağacı görünürlük kök nedeni düzeltmesi: Önizleme kartı ağacı, dışarıdaki JPG dosyasını `<image href>` ile çağıran SVG wrapper üzerinden yüklemeye çalışıyordu. SVG bir HTML `<img>` olarak açıldığında tarayıcılar güvenlik nedeniyle iç içe dış kaynak görselini göstermeyebilir; bu, ağacın tamamen kaybolmasına yol açıyordu. Önizleme artık orijinal JPG'yi doğrudan yüklüyor; karanlık zemin `mix-blend-mode: screen` ile kart zeminine karıştırılıyor ve ağaç görseli 44px yerine ikon alanının tamamını kullanıyor. Kaynak kod değişti; gerçek tarayıcı görüntüsü ve dağıtım doğrulaması hâlâ yapılmadı.


## 2026-12-30 — Founder, settings and Ochre ID visual/structure refinement
- Kokvara Oath preview icon retains the original JPG asset and direct image loading. Increased contrast before screen blending to suppress the near-black JPEG compression halo at the icon edges; image padding removed so the artwork uses the full 108px/78px icon surface. This is a source-level treatment; screenshot verification is still pending.
- Founder page now includes a compact studio/role/active-project identity strip and a dedicated Kokvara Oath project feature with only verified facts (in development, PC/Android, Turkish mythology). The founder emblem receives a restrained circular seal treatment; existing official social links and structured Person data are retained.
- Settings drawer styling is refined to the studio charcoal/parchment/copper palette. Existing functional language selection, reduced-motion, larger-text and high-contrast controls remain intact and persistent.
- Ochre ID account page: repaired the missing opening `<form id="auth-form">` tag and removed the duplicated email label. The missing form boundary could prevent the account JavaScript from attaching its auth submit handler. Account/Passport surfaces are visually unified under the studio palette; authentication, MFA, profile and data flows are not otherwise changed.
- No production merge, Actions workflow or Cloudflare deployment was started. Runtime/browser screenshot QA remains pending.


## 2026-12-30 — Ochre ID registration and settings workspace redesign
- Account creation UI now communicates the actual passwordless email flow with a three-step guide (email, verification, player profile), a clear signup/login segmented control, an email field with contextual helper text, a prominent primary action with loading state, security explanation and three concise ecosystem benefits. No inactive Google/Apple/Steam login buttons were fabricated; current authentication continues through the configured Supabase email flow.
- Registration CTA wording now says "free account" and reflects the passwordless verification flow. The submit button exposes aria-busy while the existing Supabase request is pending.
- Settings now has four real categories: General, Appearance, Accessibility and Account. Appearance adds persistent Ochre/Forest/Ice accent presets and compact-interface preference; Accessibility adds a stronger keyboard focus outline; existing language, reduced-motion, large-text and high-contrast settings remain available. Account category links to the existing Ochre ID account center and explains the existing authenticator-based 2FA path.
- Added portal contract tests for the registration flow, the four settings categories, accent persistence and preference controls. Static source assertions are run before commit; browser screenshot/runtime validation remains pending.
- No production merge or Cloudflare deployment was started.

- Follow-up: the signup progress indicator now advances to the email-verification step after Supabase accepts the request and resets to step one when switching between signup and login. The third step marker is explicitly numbered for consistent alignment.


## 2026-12-30 — Monochrome studio theme, newsroom and discovery improvements
- Reworked the shared settings drawer into four focused categories: General, Appearance, Accessibility and Account. Language remains available in one place only; the separate news-preference panel and multiple accent presets were removed to reduce duplication. The visual system now uses a fixed 60/30/10 balance: 60% black/charcoal, 30% white/ivory and 10% Ochre accent.
- Added a persistent dark/light control to the shared top bar. The animated moon/sun state is stored as `ochre-theme`, its accessible label follows the selected language, and it respects reduced-motion preferences.
- Added a bottom save toast for language, theme and accessibility/interface preference changes. The toast uses a live status region and an entrance/exit animation.
- Rebuilt the announcements feed as an editorial newsroom: featured story treatment, art, category metadata, tags, category filters, search, result count and an empty state. The feed currently contains one verified development update; no additional announcements were fabricated.
- Added a compact preview metrics strip for rating, downloads and players. The catalogue explicitly stores these values as `null` because Kokvara Oath is unreleased and no verified public counters are connected. The UI displays “Yakında / Coming soon”; numeric count-up animation runs only when a future verified number is supplied.
- Added answer-first studio FAQ content and matching FAQPage structured data, WebSite/WebPage schema, retained Organization/Person/VideoGame schema, a factual `llms.txt`, and a canonical public-page sitemap. Existing robots.txt already references the sitemap. These are discoverability and semantic-clarity improvements, not a guarantee of search ranking or AI citations.
- Added restrained newsroom, preview, theme-switch, toast and FAQ micro-interactions. Reduced-motion handling is preserved across the new animations.
- Contract tests were extended for theme persistence, settings/toast behavior, searchable announcements, truthful preview metrics and AI/search discovery. Fresh source checks confirmed both JavaScript files parse, all three CSS files have balanced braces, game/news JSON parses, JSON-LD parses, and the theme/news/metrics/discovery hooks are present.
- Full Node test-suite execution and rendered browser QA are still pending. No production merge or Cloudflare deployment has been performed yet.


## 2026-12-30 — Live navigation regression and header overflow correction
- First post-merge browser QA confirmed theme switching, persistence, the four settings categories, single language selector, 60/30/10 palette description and save toast. It also exposed a blocking application initialization error: both announcement filter paths queried one element with `$` and then called `.forEach()`. `renderAnnouncements()` runs during initial `setLanguage()`, so the exception aborted `init()` before `bindNavigation()`; this explains why the five app tabs did not respond.
- Corrected both announcement-filter selectors to use the array helper `$$`. Added regression tests asserting both array queries and tab event binding.
- Added responsive shared-header breakpoints: compact navigation before tablet widths become crowded, a fixed menu panel aligned below the 82px header, smaller controls at narrow widths, and hiding the top account action while its duplicate menu account card is open.
- Static verification after the correction: both JavaScript files parse; shared-layout CSS braces balance; both filter selectors use `$$`; no single-element selector misuse remains; tablet/mobile breakpoint rules and regression tests are present.
- The previous live QA showed the top-level theme/settings behavior working, but application tabs and the header layout failing. A fresh live browser rerun after this correction is still required; mobile viewport coverage was unavailable in the browser tool.


## 2026-12-30 — Cache invalidation and compact-desktop header follow-up
- The second live browser pass still served the old application script and header layout after the navigation fix had reached the production branch. Theme/settings behavior was current, but the app tabs remained unwired in the browser. The evidence is consistent with stale browser/CDN assets because the repository production source now contains the corrected array selectors.
- Added a dated query version (`v=20261230-3`) to the changed homepage scripts/styles and shared assets on secondary routes, so the browser requests fresh asset URLs after deployment.
- Tightened the responsive header policy: horizontal nav collapses into the menu through 1320px, compact typography applies between 1321–1440px, the mobile account shortcut is hidden outside an open menu, and the top account action hides while the menu account shortcut is visible. The menu overlay aligns to the 82px header.
- Added contract tests for asset versioning and single-account visibility. Source verification and live post-cache-bust verification are pending.

## 2026-12-30 — Türk mitolojisi esintili arayüz etkileşimleri
- Ortak tema düğmesine güneş/ay dönüşümünü tamamlayan küçük Ulukayın dal motifi eklendi; mevcut `ochre-theme` kalıcılığı korundu. Sağ kenara, kaydırma oranını takip eden, etkileşimsiz ve mobil ölçüye uyarlanan kök/ağaç motifli ilerleme göstergesi eklendi.
- Duyurular araması kompakt Search Expand kontrolüne dönüştürüldü. Açma/kapatma, Escape, odak yönetimi ve mevcut filtreleme mantığı korunuyor.
- Ochre ID parola alanlarına bağımsız göster/gizle kontrolleri, canlı güç göstergesi ve 12+ karakter/büyük-küçük harf/rakam/sembol gereksinimleri eklendi. Güç göstergesi formda tüm gereksinimler tamamlanmadan gönderimi engeller; parola değişikliği mevcut `ochre-id-auth` Edge Function üzerinden yapılır ve sunucu tarafındaki ele geçirilmiş parola kontrolü korunur.
- Hesap ilerleme göstergesi numaralı daireler, dolan bağlantı çizgisi ve tamamlanan adımlarda onay işareti kullanıyor. Üçüncü adım, oyuncu profili başarıyla yüklendiğinde tamamlanır; Passport görünümünde de durum gösterilir.
- Portal ve hesap ilk yükleme sırasında yerleşime uygun skeleton yüzeyleri gösterir; diğer ortak stüdyo sayfalarında da genel skeleton yükleme kabuğu kullanılır. Veri/oturum veya sayfa yükleme akışı sonuçlandığında skeleton kaldırılır. Animasyonlar `prefers-reduced-motion` ile devre dışı bırakılır. Hesap sayfası açık/koyu tema yüzeyleri de ortak tercihle eşleşir.
- Kaynak/test sözleşmeleri güncellendi. Tarayıcı ekran görüntüsü ve canlı dağıtım doğrulaması bu değişiklikte yapılmış sayılmaz; production branch'e merge veya Cloudflare deploy yapılmadı.


## 2026-12-30 — Tema geçişi performansı ve hesap ekranı sadeleştirmesi
- Tema değişiminde sayfa arka planı/metni için 320 ms renk geçişi kaldırıldı; tema paleti anında uygulanıyor. Animasyon yalnızca güneş/ay SVG simgesinin opacity/transform hareketine indirildi (180 ms), düğme paint containment kullanıyor. Böylece tüm sayfanın tekrar tekrar boyanmasına yol açan uzun geçiş azaltıldı.
- Hesap sayfasındaki tekrar eden Ochre Foundry wordmark alt metni yalnızca bu rotada gizlendi; logo işareti korundu. Oyuncu ekosistemi başlığı, açıklaması, servis satırı ve beş bağlantılı rail kaldırıldı. Giriş kartı tek sütunda ortalanmış daha kompakt bir düzene alındı.
- Tema performansı ve hesap sayfasındaki gereksiz metinlerin yokluğu için kaynak sözleşme testleri eklendi. Kaynak kontrolleri güncellenecek; gerçek tarayıcı animasyon/FPS ölçümü bu aşamada henüz yapılmadı.


## 2026-12-30 — Tercih bildirimi, ayar simgesi ve kaydırma performansı
- “Tercih kaydedildi” bildirimi alt gezinme alanını kapatmaması için güvenli alt boşluğa taşındı (masaüstünde 88px, mobilde 78px + safe-area). Giriş ve çıkış durumları ayrı sınıflarla yönetiliyor; hızlı ardışık kayıtlar eski zamanlayıcıları temizliyor.
- Ayarlar düğmesindeki dişli SVG'si simetrik, merkezlenmiş bir çark geometrisiyle değiştirildi. SVG kendi kutusunda ortalanıyor ve hover/açık durumunda düşük maliyetli dönüş uyguluyor.
- Kaydırma göstergesi her scroll frame'inde belge yüksekliğini tekrar ölçmüyor. Kaydırma aralığı resize/load ve ResizeObserver güncellemelerinde ölçülüyor; scroll frame'i yalnızca önceden hesaplanan aralıkla oranı güncelleyip dolum katmanına transform uyguluyor. Böylece tekrarlı layout ölçümü ve height hesaplama azaltıldı.
- Kaynak sözleşme testleri eklendi. Gerçek cihaz FPS ve tarayıcı ekran görüntüsü doğrulaması henüz yapılmadı; PR #21 taslak kalıyor, production merge/deploy yapılmadı.


## 2026-12-30 — Tercih bildirimi ve hesap adımları hizalama düzeltmesi
- “Tercih kaydedildi” bildirimi masaüstünde 112px, mobilde 98px alt boşluğa taşındı; menüden ayrık kalacak şekilde giriş/çıkış geçişleri sadeleştirildi.
- Ayarlar düğmesinin SVG dişlisi simetrik 8 çıkıntılı geometriyle yenilendi; düğme ve SVG merkez hizası korunuyor.
- Kaydırma göstergesinde küçük dekoratif drop-shadow ve dolum gölgesi kaldırıldı; gösterge paint/layout containment aldı. Scroll frame'inde yalnızca önceden ölçülmüş aralıkla transform güncelleniyor; belge yüksekliği scroll callback'inde okunmuyor.
- Hesap ilerleme adımları eşit kolonlarda ortalandı. Sayı biçimi 1/2/3 oldu; tamamlanan adım yeşil onay işaretine dönüşüyor ve bağlantı çizgisi yeşil animasyonla sonraki daireye ilerliyor.
- Kaynak sözleşme testleri eklendi. Gerçek tarayıcı/FPS doğrulaması henüz yapılmadı; PR #21 taslak, production merge/deploy yapılmadı.


## 2026-12-30 — İlerleme göstergesi sınırı ve hesap adımları
- Kaydırma dolumu artık JS tarafından hesaplanan ilerleme oranını CSS değişkenine de yazar; dolum çizgisi ölçülü iz içinde kalır ve en alta gelindiğinde tam olarak iz sınırında biter. Alt kök motifi kendi kutusunun içine alındı.
- Ayar çarkı 8 eşit dişli, merkez deliği olan simetrik bir SVG geometrisiyle yeniden çizildi; 24×24 görünüm alanının dışına taşan koordinat bırakılmadı.
- Hesap adımları tek sütunlu işaretçi/başlık/açıklama düzenine geçirildi; eski iki sütunlu grid yerleşimi kaldırıldı. Numaralar dairelerin ortasında, başlık ve açıklamalar altlarında merkezli. Tamamlanan adımlar yeşil ✓ olur; bağlantı çizgisi CSS değişkeniyle bir sonraki adıma ilerler.
- Yeni kaynak sözleşme testi eklendi. Tarayıcı ekran görüntüsü ve gerçek cihaz FPS ölçümü hâlâ yapılmadı; üretim dalına merge/deploy yapılmadı.


## 2026-12-30 — Ochre ID kayıt kapısının asıl nedeni ve güvenli akışın geri kurulması
- Supabase Auth `Allow new users to sign up` ayarı kasıtlı olarak kapatılmıştı. Amaç, tarayıcıdan doğrudan `auth.signUp()` / OTP ile kullanıcı oluşturulmasını engelleyip kayıtları HIBP k-anonim parola taraması ve rate limit uygulayan `ochre-id-auth` Edge Function üzerinden geçirmekti. Bu ayarı açmak çözüm değildir; kapalı kalmalıdır.
- Üretim web istemcisi sonradan tekrar doğrudan `client.auth.signUp()` ve `client.auth.signInWithOtp()` kullanmaya dönmüş; bu yüzden yeni kayıtlar `signup_disabled` / `otp_disabled` ile reddedilmiştir. E-posta parola sıfırlama formu da `client.auth.updateUser({password})` ile Edge Function HIBP kontrolünü atlıyordu.
- Güvenli tasarım: yeni kullanıcı adı/parola kayıt ve girişleri Edge Function `register` / `login`; parola kurtarma tek kullanımlık kurtarma koduyla `recover`; hesap yükseltme `claim`; parola değiştirme `change_password`. Yeni hesaplarda e-posta/telefon gerekmez. Supabase public signup kapalı kalır.
- İki mevcut Auth kullanıcısı bulundu; ikisinin de e-postası doğrulanmış ve parolası mevcut, henüz Ochre kullanıcı adı/handle yok. Silme veya yeniden oluşturma yok. Mevcut kullanıcılar e-posta + parola legacy girişiyle aynı Auth UID üzerinden `claim` yaparak yükseltilir.
- Yeni/değiştirilen parolalar sunucuda en az 12 Unicode karakter, en çok 72 UTF-8 byte ve küçük harf/büyük harf/rakam/sembol şartlarına bağlandı. Eski parolalarla login uyumluluğu için login denetimi 8–72 byte politikasında kaldı. Register/claim/recover/change_password HIBP kontrolü yapar; kontrol başarısızsa işlem kapalı kalır.
- E-posta kurtarma formu kaldırıldı; tarayıcıdan doğrudan parola yazımı yok. Sentetik `.invalid` e-posta adresleri hesap arayüzünde ve dışa aktarmada gizlenir. TOTP/MFA akışı korunur.
- Supabase doğrulaması: `ochre_auth_handles`, `ochre_recovery_codes`, `ochre_auth_rate_limits` RLS açık; anon/authenticated SELECT/INSERT yok; service_role erişimi var. Rate-limit ve recovery-code RPC'leri SECURITY DEFINER değil ve EXECUTE yalnızca service_role. `change_password` rate-limit action'ı mevcut constraint içinde; yeni migration gerekmedi.
- Uygulanmış migration'lar: `20261228221740_ochre_id_username_auth`, `20261230011212_ochre_auth_change_password_rate_limit`. Security Advisor'daki RLS-without-policy INFO bulguları kasıtlı server-only tablolara ait; yerleşik `auth_leaked_password_protection` WARN devam ediyor çünkü plan/uygulama Free katmanda bu ayarı açmıyor; uygulama seviyesinde HIBP denetimi kullanılıyor.
- İlk dal incelemesinde `ochre-id-auth` ACTIVE v1 idi. Kullanıcının 2026-12-30 tarihli açık devam/yayın onayından sonra güncel kaynak ACTIVE v3 olarak dağıtıldı (`verify_jwt=false` korunuyor). Public signup ayarı değiştirilmedi.
- Kaynak doğrulama: browser JS / Edge Function / auth-core parse PASS; CSS brace balance 0; HTML duplicate ID yok; JS'den doğrudan signup/OTP/email-reset/password-update çağrıları kaldırıldı. GitHub Actions tam Node regresyon paketi 46/46 PASS (run `52782017435`, commit `7d81b2cf4b986dbc3cc4afc7444622ec105e6e24`). Gerçek tarayıcı/FPS ve gerçek hesap E2E testi bu ortamda çalıştırılmadı.
- PR #23 `864436a64cdc0a0d85b52cecb3bfcfa7e01ece6e` commit'iyle `ochre-foundry-portal` production branch'ine merge edildi. Production push CI 46/46 PASS (run `52782473917`). Edge Function v3 ACTIVE. Cloudflare Pages otomatik deploy tetiklenmiş olmalı; canlı URL bu ortamın ücretsiz erişim araçlarıyla açılamadığı için deploy sonucu doğrulanmadı. Gerçek hesap E2E ve tarayıcı görsel QA hâlâ bekliyor. Supabase public signup kapalı kalır.


## 2026-12-30 — Ochre ID v3 dağıtımı ve MFA API sertleştirmesi
- Kullanıcı açıkça devam/yayın onayı verdi. Supabase Edge Function `ochre-id-auth` ACTIVE v3 olarak dağıtıldı; `verify_jwt=false` ayarı korundu, çünkü fonksiyon korumalı işlemlerde bearer token'ı kendisi doğruluyor.
- Yeni parola kuralı v3'te register/claim/recover/change_password işlemlerinin hepsinde zorunlu: 12+ Unicode karakter, 72 UTF-8 byte üst sınırı, küçük/büyük harf, rakam ve sembol. Legacy login 8–72 byte uyumluluğunu koruyor.
- Güvenlik incelemesinde AAL bypass bulundu: arayüz MFA akışını zorunlu tutsa da doğrudan Edge Function çağrısı claim/change_password/generate_recovery_codes işlemlerini AAL1 ile deneyebilirdi. v3, aynı bearer token'ı `getUser(token)` ile Auth üzerinde doğrular, imzalı JWT `aal` claim'ini okur ve admin MFA faktör listesini kontrol eder. Kullanıcının verified MFA faktörü varsa bu üç işlem AAL2 gerektirir; faktör durumu okunamazsa fail-closed `mfa_status_unavailable` döner.
- Aynı doğrulama, Supabase public user tablolarındaki mevcut restrictive RLS politikalarını da kontrol etti. `ochre_profiles`, `ochre_cloud_saves`, `ochre_entitlements`, `ochre_friends`, `ochre_game_sessions`, `ochre_platform_accounts`, `ochre_user_achievements` ve `veyrath_player_characters` için `require_aal2_for_mfa_enabled_users` politikası mevcut; verified MFA kullanıcılarında doğrudan REST/DB erişimi de AAL2 ister. Katalog tabloları public/read-only, purchase transaction tablosu client erişimine kapalı. Auth destek tabloları service_role-only.
- Hesap girişinde eski `#email` focus seçicisi `#auth-username` olarak düzeltildi. MFA challenge sürerken hesap mod değiştirme düğmeleri gizleniyor; doğrudan API çağrıları için sunucu tarafı AAL kontrolü eklendi.
- GitHub Actions regresyon paketi 46/46 PASS: run `52782017435`, head commit `7d81b2cf4b986dbc3cc4afc7444622ec105e6e24`. PR #23 hâlâ production'a merge edilmedi.
- Gerçek HTTP fonksiyon çağrısı ve gerçek kullanıcı kayıt/login/kurtarma akışı test edilemedi: bu ortamın dış ağ DNS erişimi yok; ücretli tarayıcı aracı kullanılmadı ve üretim verisine geçici test hesabı eklenmedi. Cloudflare Pages site yayını, PR merge edilince tetiklenecek; henüz canlı sayfada doğrulanmadı.
- Supabase `Allow new users to sign up` kapalı bırakıldı; Auth ayarı, mevcut iki Auth kullanıcısı ve DB verileri değiştirilmedi.


## 2026-12-30 — PR #23 production merge
- PR #23 merged into `ochre-foundry-portal`: `864436a64cdc0a0d85b52cecb3bfcfa7e01ece6e`.
- Production push workflow run `52782473917`: 46 tests, 46 passed, 0 failed.
- Supabase `ochre-id-auth` remains ACTIVE v3; `verify_jwt=false` intentional; public signup remains disabled.
- Cloudflare Pages production auto-deploy should trigger from the production-branch merge. The live `https://ochre-foundry.pages.dev/account/` URL could not be opened with available free tools in this environment, and no Cloudflare deployment-status connector is available. Do not claim the Pages deployment is confirmed.
- No real registration/login/recovery/TOTP HTTP E2E or browser screenshot/FPS QA was performed. Outbound DNS/network was unavailable; no paid browser tool was used; no temporary production user was created.
- Next verification gate: once the live site is reachable, check the account page asset version, then run controlled registration, legacy same-UID claim, password change, recovery-code reset and MFA tests. Keep Supabase public signup disabled.


## 2026-12-30 — Ochre ID hesap arayüzü yeniden tasarımı (feat/ochre-id-redesign)
- Çalışma dalı feat/ochre-id-redesign, taban ochre-foundry-portal commit aa9e76626872195b0f8ef9e445e3e04fde281ae5. Üretim dalı ve main değiştirilmedi.
- Yalnızca hesap sayfasının görünümü ve istemci tarafı etkileşim katmanı hedeflenir. Supabase Auth, Edge Function, API çağrıları, veritabanı şeması, RLS, kayıt/giriş/parola/MFA ve hesap taşıma akışlarına müdahale edilmez.
- Yeni görünüm dosyaları site/assets/ochre-id-redesign.css ve site/assets/ochre-id-redesign.js; mevcut site/account/index.html bunları yükler. Var olan ochre-id.js event handler'ları ve mevcut form/DOM kimlikleri korunur.
- Gerçek verisi olmayan oyun istatistikleri - olarak sunulur. Ülke ve avatar alanları mevcut ochre_profiles şemasında bulunmadığından yalnızca bu cihazın yerel arayüz tercihi olarak saklanır; hesaplar arası eşitleme veya sunucuya kaydetme iddiası yoktur. Kullanıcı adı, cihaz listesi, güvenlik olay zaman çizelgesi, depolama kotası ve çevrimiçi presence verileri mevcut API'de bulunmadığından sahte veri üretilmez.
- Steam/Google Play platform bağlantısı ve tamamlanmamış platform özellikleri tamamlanmış gibi gösterilmez. CI, Cloudflare preview, 390px/masaüstü tarayıcı ekran görüntüsü ve görsel QA bu aşamada bekleniyor.

- UI denetiminde profil tablosunda yalnızca user_id, player_id, display_name, created_at alanları bulundu; avatar/ülke için sunucu alanı yok. Oturum cihaz envanteri, güvenlik olay günlüğü, presence, bulut kota/boyut alanları da mevcut istemci sorgularında bulunmuyor. Bu nedenle arayüz bu verileri uydurmaz; avatar/ülke yalnızca cihaz yerel tercihi olarak kalır.

- Mobilde alt gezinme yalnızca oturum açılmış Passport görünürken açılır. Avatar seçim penceresinin X ile kapatılması bekleyen onayı da iptal eder. Arkadaş istekleri ve mevcut arkadaşlar ayrı gruplandırılır; çevrimiçi presence uydurulmaz. Oyun kütüphanesinde Kokvara Oath ilk sıraya alınır; son oturum bilgisi varsa son oynanan rafına taşınır.

## 2026-12-30 — Ochre ID arayüz denetimi ve preview sonucu
- PR #25 açık ve birleştirilmedi. Son kod commit'i `f8c3a06568d451d2c4256fd3cd09f1111563f3a8`; üretim dalı `ochre-foundry-portal` ve `main` değişmedi.
- GitHub Actions Node regresyon paketi 48/48 PASS, 0 başarısız (run `52807484270`). Cloudflare Pages branch preview son kod commit'inde başarılı: `https://9f2b11e3.ochre-foundry.pages.dev/account/`; üretim dağıtımı yapılmadı.
- JavaScript parse PASS, CSS blok dengesi 235/235, HTML duplicate ID 0. Yeni dependency yok. Değişen dosyalar: `site/account/index.html`, `site/assets/ochre-id-redesign.js`, `site/assets/ochre-id-redesign.css`, `tests/portal-ui-enhancements.test.mjs`, `SITE_MEMORY.md`.
- Tarayıcıda masaüstü/390px mobil ekran görüntüsü ve gerçek etkileşim QA'sı yapılamadı: preview URL mevcut web açma aracında erişilemedi; yerel çalışma ortamında dış DNS erişimi yok; ücretli screenshot/browsing servisi kullanılmadı. Bu kabul maddeleri tamamlanmış sayılmaz.

- Hesap rotasında ortak portal üst başlığı `position:static` olarak zorlandı ve ortak sabit kaydırma göstergesi gizlendi; böylece scroll sırasında içerik üzerine çubuk binmez.

## 2026-12-30 — Ochre ID son kabul kontrolü
- Son kod commit'i `5d2bdd4f2d75b0eb16fd202d091388ffd4e5c1d2`; Cloudflare Pages branch preview başarıyla dağıtıldı: `https://6e68efda.ochre-foundry.pages.dev/account/` (branch alias: `https://feat-ochre-id-redesign.ochre-foundry.pages.dev/account/`).
- GitHub Actions run `52807690517`: 49 test geçti, 0 başarısız. Cloudflare Pages check: success. JS parse PASS; CSS braces 235/235; HTML duplicate IDs 0.
- PR #25 açık, merge edilmedi. `main` ve `ochre-foundry-portal` üretim dalı değiştirilmedi; production deployment yok.
- Masaüstü ve 390px gerçek tarayıcı ekran görüntüsü alınamadı. Web inspection preview adresini açamadı ve çalışma ortamının dış DNS erişimi yok; ücretli screenshot aracı kullanılmadı. Bu görsel QA kabul maddesi açık kalıyor.
- Profil API'sinde kullanıcı adı handle alanı bulunmadığından arayüz `@username` uydurmaz; mevcut OCH- oyuncu kimliği gösterilir. Avatar/ülke cihaz yerel tercihi olarak kalır. Cihaz geçmişi, güvenlik olay günlüğü, presence ve bulut kota/senkron çatışma verileri mevcut API'de yoktur; UI bunları tamamlanmış gibi göstermez.

- Son arayüz incelemesinde avatar seçim onay çubuğunun modal katmanının altında kaldığı saptandı; z-index sırası 70 (onay) > 60 (modal) > 45 (mobil sekme) olarak düzeltildi. Mobil avatar sheet 100dvh tam ekran yüksekliğine alındı. Sekmeler tablist/tabpanel semantiği, ok tuşları/Home/End gezinmesi ve görünür klavye odağı aldı. Arkadaş istek gruplaması TR/EN metinlerinde çalışır; presence bağlı değilken gri 'durum bilgisi yok' noktası kullanılır. Oyun detayında yalnızca kayıtlı son oturum süresi ve tarihi gösterilir; olmayan veriler '-' kalır.

- Oyunlar sekmesinde son 6 gerçek oturum kaydı yatay kaydırılabilir Son Oynanan rafında gösterilir; oturum yoksa yalnızca 'Oyun verisi bağlanınca dolacak' yazılır. Kütüphane kartlarında Kokvara Oath için mevcut `kokvara-oath-icon.svg` kullanılır; diğer oyunların kapak görseli yoksa 'Kapak görseli hazırlanıyor' etiketi gösterilir. Kartlar gerçek katalog sırasından ayrı olarak Kokvara Oath'ı ilk sıraya alır.

- Ülke seçimi 12 sabit seçenekten ISO 3166-1 alpha-2 ülke/bölge listesine genişletildi; bayraklar Unicode bölgesel gösterge çiftleri, adlar tarayıcının yerleşik `Intl.DisplayNames` API'siyle sayfa diline göre üretilir ve alfabetik sıralanır. Yeni paket eklenmedi.

## 2026-12-30 — Ochre ID arayüzü final QA (önceki açık notları günceller)
- Son başarılı kod commit'i `36bef0f7a10cd357e573b25c19d0e0a2e86d1df4`; ardından yalnızca QA ekran görüntüleri `docs/qa/` altına eklendi. Branch preview son kod için başarılı; screenshot commit preview: `https://a22e4ada.ochre-foundry.pages.dev/account/`.
- GitHub Actions run `52813491922`: 57/57 Node testi PASS; Chrome browser QA job `163480956339`: 1440x1000 desktop ve 390x844 mobile, 5/5 desktop tab ve 5/5 mobile tab PASS, yatay taşma yok, JS runtime exception yok.
- Browser QA: avatar Evet/Hayır/X, ülke Evet/Hayır, görünen ad Hayır, onay çubuğunun mobil alt nav üstünde kalması doğrulandı. Ülke listesinde 250 seçenek (249 ISO kodu + boş seçim) var.
- Ekran görüntüleri: `docs/qa/ochre-id-desktop-1440x1000-2026-12-30.jpg` ve `docs/qa/ochre-id-mobile-390x844-2026-12-30.jpg`. Bunlar izole test tarayıcısında gerçek hesap verisi olmadan açılan hesap arayüzünün boş-veri durumudur; sahte kullanıcı/oyun verisi eklenmedi.
- Kokvara Oath kartı için mevcut `kokvara-hero-background.png` kullanılır; diğer oyunların gerçek kapak dosyası yoksa 'Kapak görseli hazırlanıyor' yazılır. Kokvara için gerçek oyun sayfası `/games/kokvara-oath/` bağlantısı; diğerlerinde olmayan URL uydurulmaz.
- Önceki notlarda 'görsel QA açık' ve 'Kokvara icon kullanılıyor' ifadeleri bu kayıtla supersede edilir. Görsel QA tamamlandı; Meta AI referans URL'si açılmadığından birebir piksel eşleşmesi değil, yazılı tasarım şartlarının uygulanması hedeflendi.
- PR #25 açık ve merge edilmedi; production branch ve `main` değiştirilmedi. Cloudflare production deploy yok. Auth, Supabase, Edge Function, API ve DB şeması değiştirilmedi; yeni dependency yok.
- Bilinen veri sınırları devam eder: avatar/ülke yalnızca cihaz yerelinde; `@username`, cihaz oturum envanteri, güvenlik olayları, presence, bulut kota/senkron durumu mevcut API'de yok. Bunlar tamamlanmış gibi gösterilmez.


## 2026-12-31 — Ochre ID PDF handoff visual alignment pass
- Applied the presentation-only refinement layer from the newer platform-suite stylesheet to the existing `feat/ochre-id-redesign` branch. The account workspace now starts 10px below the shared header; desktop navigation uses a 176px rail with a 28px gutter and 48px tab rows; mobile navigation uses five equal 52px touch targets; shared action controls align to a consistent 40px minimum height.
- Refined the profile cover, avatar ring, name hierarchy, stat grid, XP track, form controls and focus states. The existing five-tab DOM assembly and avatar/country/name confirmation behavior remain in the branch's existing presentation script.
- Security device inventory and event history remain honest unavailable states; cloud quota/sync conflict metadata and online presence are not fabricated. Avatar and country remain device-local in this branch because its current profile API has no server fields for them.
- Only `site/assets/ochre-id-redesign.css`, the stylesheet cache version in `site/account/index.html`, this memory file, and the layout regression assertion were changed. No Auth, Supabase, Edge Function, API, database schema, RLS, signup/login/password/MFA or account migration was changed. No dependency was added.
- The new layout regression assertion was committed before the CSS refinement. Automated execution is pending; the GitHub workflow did not return a run for the test-only commit. Cloudflare branch preview and fresh desktop/mobile screenshots remain to be verified before acceptance.
- PR #25 remains open and unmerged. No merge or production deployment was performed.


## 2026-12-31 — Ochre ID PDF handoff visual pass verification
- Latest branch head: `efe11fa228fe549102762eefcd62ed18bff765d8`. GitHub Actions run `52842184730`: Node regression suite **58/58 PASS**; Chrome browser QA job completed successfully.
- Browser QA verified 1440×1000 desktop and 390×844 mobile; five desktop tabs and five mobile tabs passed; no horizontal overflow; no browser runtime exceptions. Avatar Evet/Hayır/X, country Evet/Hayır, visible-name cancellation, and mobile confirmation-bar clearance all passed.
- Desktop and mobile screenshots were captured by the browser QA job and visually inspected. Empty-data values remain dashes; no synthetic account, game, friend, presence or cloud quota values were introduced.
- Static verification: CSS braces 418/418; HTML duplicate IDs 0; stylesheet cache-buster points to `20261231-1`.
- Cloudflare branch alias `https://feat-ochre-id-redesign.ochre-foundry.pages.dev/account/` is reachable, but the served stylesheet still contains the previous 34px workspace top padding and old 170px rail. The latest CSS is present in GitHub and in the CI screenshots, but the Cloudflare preview has not refreshed. Commit-specific preview hosts tested returned 404. Therefore the fresh Cloudflare preview is **not verified** and must not be represented as deployed.
- PR #25 remains open and unmerged. No merge, production deployment, Auth/Supabase/Edge Function/API/database/RLS change, or new dependency.


## 2026-12-31 — PDF handoff structural correction
- User feedback confirmed the previous visual pass was not close enough to the supplied PDF. Re-opened `ochre-id-handoff.pdf` (pages 2–3 visual references; pages 4–13 detailed requirements) and compared the intended navigation/layout against the branch source.
- Root cause: desktop workspace still used a vertical left sidebar despite the PDF requiring horizontal desktop tabs (mobile bottom tabs); a global "Ochre ID" title was also displayed above all tab pages rather than letting each tab own its heading.
- Added a RED regression test in commit `0d51e5df82d10de81c03f46803278a535b8290be`; workflow run `52843703103` failed at the repository test step as expected before the implementation.
- Changed desktop workspace to a compact centered column with a horizontal top tab rail; switched tab semantics to horizontal; retained mobile bottom navigation. Removed the persistent global title visually while retaining the existing sign-out action. Tightened profile banner/avatar/stat scale and reduced boxed surfaces to better match the handoff's restrained hierarchy. Updated stylesheet cache key to `20261231-2`.
- Implementation commits: JS `2ac83992b56509f490d2f575db7b5a9f69025df6`, CSS `63389d3c2663b14ff1cb6f5f618c1c45e5b6fb6a`, account HTML `0bac1b07ac903c66dc35e1f0da75963669740f21`.
- Auth, Supabase, Edge Functions, API, database, RLS, registration/login/password/MFA and account migration remain untouched. No new dependency. PR #25 remains open and unmerged; production was not deployed.
- GREEN workflow result and fresh Cloudflare preview / screenshot comparison are still pending; do not mark the PDF acceptance checklist complete until desktop and mobile screenshots are reviewed against the supplied reference.


## 2026-12-31 — PDF category-screen and pill-navigation refinement
- User clarified the visual target: no visible global “Ochre ID” title at the top; reproduce the PDF category-by-category screen hierarchy; avoid rectangular cards where possible and use horizontal rounded controls.
- Re-inspected the PDF reference images (pages 2–3). The reference shows five independent category screens with each screen's own heading, restrained flat content, thin separators, a bottom five-item navigation and a separate full-screen avatar picker. The earlier horizontal desktop top rail / persistent workspace treatment was not a faithful interpretation.
- Removed the global passport heading text and hid the passport kicker/title; kept the sign-out action. Each of the five tab panels retains its own category heading. Desktop category controls are now compact horizontal rounded pills; mobile navigation is a centered floating rounded capsule with five equal items. Flattened profile/security/game/friend/cloud section surfaces where existing selectors permit, replaced card-like dividers with thin horizontal separators, and rounded interactive controls.
- Added regression test in commit `6ed20b33927ff55dd69a43bc7b17035a7462f95f` to enforce title-free header, rounded category controls and independent category heading. CI run `52846146723` started while the test-only commit was at HEAD; final implementation commits followed and a fresh CI run is required for GREEN verification.
- Implementation commits: CSS `b1236e5152f5fa241639d9b9460660956c2c3ba6`; JS `ff2d5f1344ae5795293b7e1aa6f80ca0be71e7f9`; account HTML cache key `20261231-3`, commit `147579c878b5582a805e7d68c941da702ddadc7f`.
- No Auth, Supabase, Edge Functions, API, database, RLS, signup/login/password/MFA, or account data behavior changed. No dependency added. PR #25 remains open and unmerged; production was not deployed.
- Desktop/mobile visual QA and a fresh Cloudflare preview are still required before calling the PDF acceptance criteria complete.


## 2026-12-31 — Ochre ID yalnızca Profil bölümü / AAA kapsül arayüzü
- Kullanıcının açık kapsam sınırı: yalnızca hesap merkezindeki **Profil** sekmesi değiştirilecek; Güvenlik, Oyunlar, Arkadaşlar, Bulut ve hesap dışındaki tüm sayfalar aynı kalacak. main dalına dokunulmayacak; yalnızca ayrı dal ve Cloudflare Pages preview hedeflenecek; canlıya alma/merge yok.
- Yeni çalışma dalı feat/ochre-id-profile-aaa, başlangıç noktası feat/ochre-id-redesign HEAD 2b61bab227c32abb23bea9cd779fafade45f1d5a. main üzerinde değişiklik yapılmadı.
- Profil sekmesinde profil kimliği hiyerarşisi güçlendirildi: avatar seçimi, gerçek Ochre kullanıcı adı (user_metadata.username), görünen ad, ülke/flag satırı, Ochre Player ID kopyalama, biyografi önizlemesi ve düzenleme, karakter sayacı, profil tamamlama göstergesi ve kapsül biçimli istatistik satırları.
- Biyografi mevcut ochre_profiles şemasında sunucu alanı olmadığı için kullanıcı ID'siyle anahtarlanan localStorage'da cihaz-yerel saklanır; UI bunu açıkça belirtir. Avatar ve ülke tercihleri de mevcut davranış gibi cihaz-yereldir. Sunucuya yeni alan/şema/API eklenmedi.
- Stil yalnızca #profile-panel kapsamına alındı: keskin dikdörtgen/kart yüzeyleri kullanılmadı; bilgi, etiket, buton, alan ve istatistikler yatay kapsül formlarına dönüştürüldü. Çok satırlı biyografi alanı erişilebilirlik ve yazılabilirlik için geniş, 26px köşeli yuvarlatılmış yüzeydir. Dar mobil ekranlar için 600px ve 360px kırılımları eklendi; metin sarma ve min-width:0 ile taşma önlemleri tanımlandı.
- Profil sekmesi dışında stil değişikliği yok. ochre-id.js içindeki tek bağlantı değişikliği, oturum açan kullanıcının mevcut username ve user ID bilgisini profil görünümüne aktarmak ve oturum kapanınca bu DOM verisini temizlemektir; Auth akışı, Supabase sorguları, Edge Function, tablo, RLS ve diğer sekmelerin davranışı değiştirilmedi.
- Test-first: profil username/bio/capsule/responsive beklentileri için regresyon testi eklendi. CI henüz bu yeni dal için çalıştırılmadı; test sonucu BEKLİYOR. Cloudflare Pages preview URL'si ve gerçek masaüstü/mobil ekran görüntüsü henüz doğrulanmadı.
- Güncel kaynak değişiklikleri: site/assets/ochre-id-redesign.js, site/assets/ochre-id-redesign.css, site/assets/ochre-id.js (profil kimlik köprüsü), site/account/index.html (profil asset cache key), tests/portal-ui-enhancements.test.mjs. Bu bellek dosyası dışında başka sayfa/sekme değiştirilmedi.
- PR/preview test süreci tamamlanana kadar bu çalışma **uygulandı, fakat doğrulanmadı** statüsündedir. PR açılırsa hedef taban yalnızca ochre-foundry-portal olacaktır; merge veya production deploy yapılmayacaktır.

- Son düzeltmeler: boş biyografi önizlemesi gizlendi; biyografinin cihaz-yerel saklandığı düzenleme alanında açıkça yazıyor; CSS/JS cache key değerleri 20261231-profile-2 olarak yenilendi. Son kaynak HEAD doğrulaması ve statik regresyon kontrolleri tekrar yapılmalı.
- PR #27 yalnızca bu altı dosyalık profil farkını gösterecek şekilde base `feat/ochre-id-redesign` olarak ayarlandı. Bu nedenle mevcut GitHub Actions workflow'unun `ochre-foundry-portal` hedef dal filtresine girmez; son HEAD için CI sonucu mevcut değil. Önceki run 52848812978 iki CSS test seçicisi hatasıyla başarısız olmuştu; test seçicileri düzeltilip yeni biyografi notu testi eklendi, fakat yeni tam CI çalıştırması doğrulanmadı.
- Cloudflare branch preview hostu doğrulanamadı. TinyFish browser QA başlatma girişimi, cüzdan bakiyesi -$0.28 olduğu için çalışmaya başlamadı; dolayısıyla preview deploy, ekran görüntüsü, mobil/masaüstü taşma ve konsol durumu doğrulanmış sayılmaz. Ücretli bakiye yüklemesi yapılmadı. Canlı siteye dokunulmadı.

- Ek yerleşim düzeltmesi: profil durum etiketi artık grid içinde kendi kapsül satırına sabitlendi; avatar, kimlik metni, aktif durumu ve avatar düzenleme eylemi ayrı grid alanlarında. CSS cache key 20261231-profile-3 olarak yenilendi. Son HEAD: 34f425f9c468009b03a512fb47ca1c6f6245862e.
- Son kaynak doğrulaması bu committen sonra yeniden yapılmalı. CI ve Cloudflare Pages preview halen doğrulanmadı; ücretli browser QA cüzdanı kullanılmadı.

- Final cache-key alignment: both ochre-id-redesign.js and ochre-id-redesign.css now use 20261231-profile-3. Account HTML cache update commit: 4672d88ca26ef0f3897bfd76f1cc0cbfa51cb20a. Latest memory update records the state before this final HTML cache-only commit.

## 2026-12-31 — Ochre ID profil regresyon düzeltmeleri
- Kullanıcının onayıyla yalnızca `feat/ochre-id-profile-aaa` dalındaki Profil sekmesi düzenlendi. `main`, Güvenlik, Oyunlar, Arkadaşlar, Bulut ve diğer sayfalar değiştirilmedi.
- `.id-profile-hero` için önceki kart tanımları (13px radius, kenarlık, gradient kart zemini, gölge ve ara breakpoint ezmeleri) kaldırıldı. Tek yatay, kart yüzeyi olmayan profil hero tanımı ve iki mobil grid kırılımı bırakıldı.
- Avatar eylemi teke indirildi: hero içindeki “Avatarı Değiştir” butonu ve profil ayarları içindeki tekrar satırı DOM üretiminden kaldırıldı. Avatar düğmesi tek tıklanabilir avatar kontrolü olarak kaldı.
- Avatar düğmesinin kendisi en az 44×44px; ülke satırı ve ülke düzenleme kontrolü en az 44px; biyografi kaydetme düğmesi en az 44px yapıldı.
- Biyografi önizlemesindeki 22px mobil override ve önceki tekrar eden önizleme kuralları kaldırıldı. Tüm ekranlarda 999px yatay kapsül, çok satırlı metin sarımı ve otomatik yükseklik kullanılıyor.
- CSS doğrudan selector tanımları `.id-profile-hero` için 14'ten 3'e, `.id-profile-settings` için 6'dan 1'e indirildi. Profil dışındaki sekmelerin selector'larına dokunulmadı.
- Regresyon testine avatar tekilliği, selector sayısı, hero kart tanımının yokluğu, biyografi kapsül geometrisi ve mobil dokunma hedefleri için kontroller eklendi. Kaynak düzeyi statik kontroller: hero 3, settings 1, bio preview 1; 22px override yok; eski kart tanımı yok; avatar tekrar eylemi yok; ülke/bio-save/avatar hedefleri 44px veya üzeri; HTML JS/CSS cache key `20261231-profile-4`.
- İlgili commitler: test `41ac22c`, CSS `7976379` + `595f86d`, JS `03621f1`, HTML cache `2741734`, regresyon testi güncellemeleri `f910f09` + `86f87aa` + `da807cc`.
- Tam Node.js regresyon paketi ve browser QA henüz çalıştırılmadı; mevcut araç bağlantısında bu dalı hedefleyen workflow dispatch/runner veya yerel repo checkout bulunmuyor. Bu nedenle testler GREEN olarak raporlanamaz. Gerçek masaüstü/mobil görsel QA yapılmadı. Cloudflare Pages preview URL'si ayrıca doğrulanmalı; production deploy veya merge yapılmadı.

- Son temizlik doğrulaması: artık kullanılmayan `.id-avatar-edit` CSS seçicilerinin tamamı da kaldırıldı; test bu ölü stilin geri gelmesini engelliyor. Son CSS commit'i `1989aa3`, son test commit'i `020e61c`.
- Güncel statik kaynak denetimi: 14/14 assertion PASS. Ölçülen selector sayıları: hero 3, settings 1, bio preview 1. Avatar eylemi tek; 44px hedefler doğrulandı; cache key'ler profile-4.
- GitHub Actions bu commit için push run döndürmedi (workflow'un push filtresi yalnızca `ochre-foundry-portal`; workflow_dispatch aracı mevcut değil). Bu nedenle `node --test tests/*.test.mjs` sonucu **ÇALIŞTIRILAMADI**; statik assertion'lar Node test paketinin yerine geçmez.
- Cloudflare Pages branch alias biçimi dokümana göre branch adındaki `/` karakterini `-` yapar. Beklenen preview adresi `https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/`; bu ortamda DNS/browser erişimi başarısız olduğundan deployment'ın hazır olduğu doğrulanmadı. Production branch ve canlı siteye dokunulmadı; merge yapılmadı.

## 2026-12-31 — Ochre ID Profil sekmesi tam yeniden düzenleme
- Kullanıcı isteğiyle yalnızca Profil sekmesinin hiyerarşisi baştan kuruldu. main ve diğer sekmelerin içerik/işlevleri değiştirilmedi; Git karşılaştırmasında yalnızca profil UI/bağlantısı, test ve bu bellek dosyası değişiklikleri yer alıyor. Çalışma dalı feat/ochre-id-profile-aaa.
- Üst başlık tek satır: Profil solda, Çıkış yap sağda yatay kapsül. Profil başlığı yalnızca Profil sekmesinde gösteriliyor; diğer sekmelerin üst başlık davranışı eski görünüme geri kapsamlandı.
- Hero artık tek yatay kapsül: avatar + köşedeki düzenleme ikonu, görünen ad, varsa @username ve sağda durum noktası. Dekoratif cover, “Oyuncu hesabı” alt başlığı, metinsel aktif rozeti ve eski profil-status etiketi kaldırıldı.
- Oyuncu ID ayrı kapsül satırına taşındı; tam ID metni satır sarımıyla korunuyor. Kopyalama düğmesi çerçevesiz tek ikon; tıklanınca ikon onay işaretine dönüşüyor ve geçici “Kopyalandı” bildirimi gösteriliyor.
- Kullanıcı adı yalnızca metadata yoksa uyarı satırı olarak gösteriliyor. “Doğrula” mevcut eski hesap yükseltme formuna yönlendiriyor; ilgili form bu hesapta yoksa işlem varmış gibi gösterilmiyor.
- Tekrarlanan Aktif/Ochre ID/Ochre Play/Ochre Cloud durum satırları kaldırıldı. “Altyapı hazır” ve profil içindeki “Oyun verisi bağlanınca dolacak” metinleri kaldırıldı; hizmetlerin çalışır olduğu yönünde yanıltıcı durum gösterilmiyor.
- İstatistikler üç metrikli tek yatay kapsülde toplandı; oyun, oynama süresi ve başarım değerleri boşsa 0 gösteriyor. Seviye, XP ve ilerleme izi aynı kapsül içinde. Doğrulanmamış XP eşiği/ilerleme yüzdesi uydurulmuyor; dolgu mevcut veri modelinde 0 kalıyor.
- Yalnızca yüzde veren Profil tamamlama göstergesi tamamen kaldırıldı.
- Profil formu tek akışa alındı: Görünen ad → Ülke → Hakkımda. Alan etiketleri üstte, girişler 56px kapsül; açıklama ve sayaç aynı satırda. Biyografi otomatik büyüyor ve resize tutamacı yok. Üç alan tek “Kaydet” düğmesiyle gönderiliyor; değişiklik yoksa düğme pasif ve nedenini açıklayan metin var. Görünen ad kaydı başarılı olduktan sonra ülke/biyografi yerel tercihleri saklanıyor; mevcut Supabase profil alanı dışında yeni sunucu alanı uydurulmadı.
- Oturum açılış bildirimi sayfa akışından çıkarıldı ve geçici toast olarak gösteriliyor. Profil alt içeriğine sabit mobil alt navigasyon ve safe-area için boşluk eklendi; masaüstünde gereksiz alt boşluk bırakılmıyor, mobilde alt navigasyon yüksekliği kadar güvenli boşluk ayrılıyor. Sayfa her boyutta 16px yan boşlukla tek kolona alındı.
- CSS'te eski profil selector yığını temizlendi. .id-profile-hero tek ana tanım, .id-profile-settings kaldırıldı; eski identity/player-stats/profile-form/copy-player-id yüzey stilleri temel stylesheet'ten çıkarıldı. Profil dışı sekmelerin üst başlığı ve çıkış kontrolü eski davranışına göre ayrı kapsamda korundu. Profil alanları, ID satırı ve istatistikler tek çerçeveli kapsül geometrisinde.
- site/assets/ochre-id.js içinde yalnızca profil kaydetme/kopyalama/avatara ait bağlantılar düzenlendi: tek kaydetme sonrası ochre-profile-saved olayı, görünür “Kopyalandı” toast'u ve avatar düğmesinin ikonunun profil verisi yenilenirken korunması. Auth akışı, veritabanı şeması, RLS, diğer sekmeler ve oyun verisi sorguları değiştirilmedi.
- Regresyon testleri yeni profile göre güncellendi. Son doğrulama: 18/18 profil sözleşmesi statik assertion PASS; redesign JS syntax PASS; auth JS syntax PASS (ES module importları çıkarılarak parse edildi); test dosyası syntax PASS; CSS brace sayıları 379/379 ve temel stylesheet 626/626. Asset cache anahtarları profile-6. Bölüm DOM sırası hero → ID → koşullu uyarı → istatistik kapsülü → tek form olarak ayrıca assertion ile korunuyor.
- Tam Node.js regresyon paketi (node --test tests/*.test.mjs) çalıştırılmadı. Yerel repo checkout/Node runner bu oturumda mevcut değil; .github/workflows/ochre-id-tests.yml default branch'te bulunmuyor (GitHub içerik sorgusu 404), dolayısıyla bu feature branch için Actions run oluşturulmadı. Workflow branch filtresini geçici değiştirme denemesi geri alındı; final diff'te workflow dosyası yok. Statik kontroller tam Node test paketi yerine geçmez.
- Cloudflare Pages preview için beklenen branch URL'si https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/; tarayıcı erişim kontrolü Internal Error döndürdü. Bu nedenle preview deployment ve ekran görüntüsü doğrulanmış değil. Görsel QA yapılmadı; kullanıcıdan masaüstü/mobil ekran görüntüsü bekleniyor. Production deploy, merge veya main değişikliği yapılmadı.


## 2026-12-31 — Ochre ID profil yerleşimi ikinci düzeltme
- Kullanıcı, önceki profilin profesyonel görünmediğini, metinlerin üst üste geldiğini ve yerleşimin dağınık olduğunu bildirdi. Kaynak incelemesi, önceki profil CSS'inin eski revizyonlardan kalma tekrar eden katmanlar içerdiğini ve ülke seçicisinin sonradan 230px genişliğe daraltıldığını gösterdi.
- site/assets/ochre-id-redesign.css içindeki eski profil son-katman bloğu tamamen kaldırılıp tek bir kanonik profil CSS bölümüyle değiştirildi. Profil dışı sekmelerin CSS kuralları korundu.
- Yeni hiyerarşi: üstte tek satır Profil/Çıkış; ayrı ve ölçülü yatay kimlik alanı; tam genişlikli ID satırı; koşullu kullanıcı adı uyarısı; tek kapsül içinde üç dengeli istatistik, seviye/XP; ardından tek kolon profil formu.
- Ülke alanının 230px sabit daraltması kaldırıldı; tüm profil alanları tam genişlikte. Yardım metni ve sayaç satırı dar ekranlarda sarılabilir. İstatistik kolonları, başlıklar, avatar ve kullanıcı adı için mobil ölçüler ayrıca tanımlandı. Alt gezinme ve safe-area boşluğu korundu.
- Asset cache key 20261231-profile-7 olarak yenilendi. Regresyon testine canonical CSS, mobil alan sarımı, ülke genişliği ve eski daraltma kuralının yokluğu için yeni kontroller eklendi.
- Commitler: CSS 55e4d6206b0dc5b87a05284a4489379ea9e091cb, HTML cache e9a578735cd84d34bc53fadf7dced7d62b27117e, CSS ölçü uyumu 2c4ca06605140db0348a3a1804dca868bacafdb5, test 9f91b4440919930295d98f43c16ef6afecb84ac7.
- Durum: kaynak düzeyinde düzeltme yapıldı; tarayıcıda gerçek masaüstü/mobil görsel QA ve Cloudflare preview erişimi henüz doğrulanmadı. main/production deploy/merge yapılmadı.


## 2026-12-31 — Profil CSS etkinleştirme ve kök neden düzeltmesi
- İkinci kaynak denetiminde kritik kök neden bulundu: eski CSS içinde `/* PDF reference finish: category-first screens, pill navigation` satırı kapanmayan bir yorum başlatıyordu. Bu nedenle sonraki profil kuralları tarayıcı tarafından yorum metni sayılıyor ve uygulanmıyordu. Önceki statik test yalnızca süslü parantez sayısını kontrol ettiği için bu hatayı yakalayamamıştı.
- Kapanmayan yorum satırı kaldırıldı. CSS yorum sayıları artık 5/5 kapanıyor; açma/kapatma süslü parantezleri 409/409. Profilin ana hero ve istatistik kapsülü kuralları artık tekil: her biri bir ana tanım. Mobil ölçüler clamp() ile ana tanıma taşındı; tekrarlı media selector'ları temizlendi.
- Profil asset cache key 20261231-profile-7 olarak kaldı. Regresyon testlerindeki eski profile-6 cache beklentileri profile-7 ile eşitlendi. Yeni test, kapanmayan yorum kaynaklı stil kaybını, tekil ana kuralları, ülke alanının tam genişliğini ve mobil form meta sarımını koruyor.
- İlgili commitler: CSS `84f19749247fe1caac17d927ea7498b93b6e7ab3`, test `c3aa26457c85d937be6d6afb414a4a21a46f5f7d`, cache test eşitleme `af318e90e829027cfaef7b2b1c5dbf2115e896b4`.
- Görsel tarayıcı QA ve Cloudflare preview deployment hâlâ doğrulanmadı. Bu düzeltme, kaynakta gerçekten etkin CSS'i sağladı; ekranda doğru göründüğü anlamına gelmez. main, production ve diğer sekmeler değişmedi.


## 2026-12-31 — Ochre ID Profil, gönderilen handoff PDF'ine göre yeniden kuruldu
- Kullanıcının daha önce gönderdiği ochre-id-handoff.pdf Library dosyası bulundu ve 13 sayfanın tamamı incelendi. Görsel referanslar 2. ve 3. sayfalarda; profilin ayrıntılı tarif ve kabul ölçütleri 6–8. ve 12–13. sayfalarda.
- Önceki uygulamanın PDF ile uyuşmadığı doğrulandı: dosyada olmayan uzun bio formu, çoklu kapsül yüzeyleri ve dört metrikli düzen kaldırıldı. Profil artık referanstaki sıraya göre: üst başlık; koyu soyut banner üzerine taşan dairesel avatar; görünen ad, @kullanıcıadı, bayrak/ülke; tek satır OCH-ID + kopyala + aktif durum; OYNAMA / ÖLÜM / BAŞARIM üçlü istatistik; tek veri notu; bağımsız yatay seviye/XP izi; Avatarı Değiştir, Görünen Ad, Ülke, Ochre ID, Ochre Play, Ochre Cloud satırları.
- Gerçek veri yokken 0 veya Seviye 1 uydurulmuyor. Oynama/başarım/seviye/XP kaynağı yoksa —; ölüm verisi mevcut modelde yoksa —. XP eşiği doğrulanmadığı için progress dolumu uydurulmuyor. Avatar çevresinde ince statik halka var; seviye çizgisi avatar ve dairelerden ayrı, düz bir yatay track.
- Eski #passport-auth-steps stepper DOM'dan kaldırıldı; stepper bağlantı çizgisinin profil alanında görünme ihtimali kapatıldı. Avatar seçimi mevcut 12 hazır SVG seçeneği ve ayrı sheet/modal olarak korundu. Görünen ad ve ülke değişiklikleri aynı Evet/Hayır onay barını kullanıyor. Görünen ad kaydı mevcut Supabase update handler'ını; ülke ve avatar mevcut cihazdaki yerel tercih saklamasını kullanıyor. Auth/DB şeması/API/diğer sekme içerikleri değiştirilmedi.
- ochre-id.js yalnızca istatistiklerin veri var/yok işaretlerini doğru aktarmak ve görünen ad kaydında avatar SVG içeriğinin ezilmesini önlemek için değiştirildi. Sahte oyun ölümü alanı veya yeni backend alanı eklenmedi.
- CSS'te eski profil kapsül/form blokları kaldırıldı ve tek profil hiyerarşisi tanımlandı. Banner/avatar/XP track için tek ana CSS kuralı; responsive ölçüler clamp() ile aynı tanıma taşındı. Açık satır ayırıcıları, 48px etkileşim hedefleri ve mobil alt navigasyon safe-area boşluğu korundu. CSS yorum/parantez kontrolü dengeli.
- Değişen dosyalar: site/assets/ochre-id-redesign.js, site/assets/ochre-id-redesign.css, site/assets/ochre-id.js, site/account/index.html (yalnızca asset cache key), tests/portal-ui-enhancements.test.mjs, bu bellek dosyası. Güvenlik/Oyunlar/Arkadaşlar/Bulut içerikleri ve main değiştirilmedi.
- Cache key 20261231-profile-8. Kaynak kontrolleri: 17/17 profil statik sözleşme kontrolü PASS; redesign JS, auth JS (ES importları çıkarılarak) ve test JS syntax PASS; CSS brace 424/424, comment 5/5; hero/banner/avatar/XP track ana selector'larının her biri tekil.
- Tam node --test tests/*.test.mjs paketi çalıştırılmadı. Cloudflare preview tarayıcıdan erişilemedi (Internal Error); bu nedenle preview deployment ve masaüstü/mobil görsel QA doğrulanmış değil. Tahmini branch preview adresi: https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/. Production deploy, merge veya main değişikliği yapılmadı.
- İlgili commitler: UI JS b7ca32c3a4e6fe730d30e110dcb4281fb9d78a12, stepper/row semantiği 8b3d3085b3644b3d309ea1047c7bcc3192c5913f, CSS 6e577f84b322a0e2a84405c2c33628df4af05bd9, veri dürüstlüğü 195b87cfaf653ee82776db7c2ec7622159d63f23, test ddb3ba37ccfe105bb6616ef0a29724b8f83550dc, responsive tekil kurallar 6be7b66560b10393d7e536f219771cc269a9f047, isim/ülke onayı e0c72adcd5405bec5ddc63a243c88e6c1d8d1c53.


## 2026-12-31 — Profil veri yükleme ve son kabul düzeltmeleri
- Profil yüklemesi, auth paneli açıldıktan sonra asenkron tamamlandığı için ilk render'da görünen ad satırının eski boş değeri tutması riski giderildi. ochre-id.js başarılı profil verisi yerleştirildikten sonra ochre-profile-loaded olayı yayıyor; redesign katmanı görünen adı ve kaydet düğmesinin dirty state'ini bu olayda eşitliyor.
- Görünen ad ve ülke değişikliklerinde aynı mevcut Evet/Hayır onay çubuğu kullanılıyor. Ülke yerel saklama hatası artık görünür toast üzerinden bildiriliyor. Kullanıcı adı doğrulama fallback'i de gizli form içindeki status yerine toast kullanıyor. Kullanılmayan ülke state'i ve statik satır değişkenleri temizlendi.
- Asset cache key `20261231-profile-9` olarak güncellendi. Testler asenkron profil yükleme olayını, görünen ad onayını ve responsive banner ölçüsünü kapsıyor.
- Son kaynak kontrolü 17/17 PASS. Redesign JS, auth JS (ES import satırı çıkarılarak) ve test JS syntax PASS. CSS brace 424/424, comment 5/5. Hero/banner/avatar/XP track ana kuralları tekil.
- İlgili son commitler: UI async sync `65db4ba0f54d5d168e24cde81d983fa90accd79e`, auth loaded event `9e5d8275ea7b9d4d5dcf2894b728c6c561e58d01`, ülke state cleanup `7d55c44e97ba8fbf4e8e0e6f0a704ef9c2eeadc5`, cache key `7ba8bec33da466e9d13049c39642eac5c85beea1`, test `c2a0fee91b549187fdc3138cce3077aea4c741e5`, banner/name-confirm test `bfa2a82f1f388ef2a5bf90f8af3e37c9662a5750`.
- Cloudflare branch preview adresi bu oturumda hâlâ erişilemiyor (Internal Error). Gerçek tarayıcı görsel QA ve tam Node test paketi yapılmadı; bu nedenle görsel kabul tamamlandı olarak işaretlenmedi. Production deploy/merge/main değişikliği yok.

## 2026-12-31 — Profil referansına birebir görsel hizalama
- Kullanıcının ochre-id-handoff.pdf dosyasındaki 2. sayfa profil ekranı yeniden açılıp doğrudan görsel referans olarak kullanıldı; 6–8 ve 12–13. sayfalardaki profil/veri/kabul koşulları tekrar kontrol edildi.
- Önceki profil ekranının PDF'ye rağmen geniş dashboard yerleşimine ve çok katmanlı eski CSS'e yaslandığı görüldü. Profil görünümü baştan, kompakt tek oyuncu paneli olarak düzenlendi: ince gri dış çerçeve ve yuvarlatılmış koyu yüzey; küçük Profil başlığı; yatay soyut banner; banner üzerine taşan ochre halkalı avatar ve kalem rozeti; ad/@kullanıcı adı/ülke; tek satır OCH-ID + kopyalama + aktif durumu; üç yalın istatistik; tek veri notu; bağımsız seviye/XP izi; açık ayar satırları.
- Profil satırları PDF'deki sırayı korur: Avatarı Değiştir, Görünen Ad, Ülke, Ochre ID, Ochre Play, Ochre Cloud. Görselde bulunmayan ek bio alanı, gereksiz kapsül/kart veya yeni metrik eklenmedi.
- Mobil alt sekme navigasyonu artık sabit yüzen kapsül değil; profil çerçevesinin altına yerleştirilen, referanstaki gibi ince üst ayırıcılı beş sekmeli gezinme. JS'de yalnızca navigasyonun ebeveyni document.body'den #passport-panel'e taşındı; sekme davranışı aynı.
- Avatar seçim modalı da referans çizgisine yaklaştırıldı: merkezlenmiş avatar önizlemesi, 4 sütunlu 12 simge, dairesel simge zeminleri ve seçili ochre halka. Görünen ad/ülke/avatar onay akışı korunuyor.
- Gerçek oyun istatistiği, ölüm, seviye veya XP ilerlemesi yoksa — gösterilir; progress dolgusu uydurulmaz. Mevcut auth ve profil kayıt işleyicileri değiştirilmedi.
- Profil CSS'inin önceki yığılmış override'ları kaldırılarak tek yeni referans bloğuyla değiştirildi; diğer sekmelerin stilleri ve içerikleri bu değişiklikte değiştirilmedi.
- Değişen dosyalar: site/assets/ochre-id-redesign.css, site/assets/ochre-id-redesign.js, site/account/index.html (yalnızca asset cache anahtarı 20261231-profile-10), yeni tests/ochre-id-profile-reference.test.mjs, bu bellek dosyası.
- Commitler: test başlangıcı 39d614aacfca43faed29a70970808a52a423a026; profil CSS 66912626e4dce262fe1416d102fd541b5783dd8b; mobil navigasyon 0965c92d63ac63cf83471d275f5460103f968fe2; asset cache 86e71520aaeba8d6103676bfe4d16953d7479255; test düzeltmeleri e8e5c81a1a8b687e60b07fa40bf143201a4cc559, 4402f13a5ce20a1504013ac38bbe66d4a64dc1b9, e08317fdebd4770c15687489fd723fdbed43a9ca.
- Kaynak doğrulama: CSS 424 satır; yorum ve süslü parantez dengesi PASS; redesign JS parse PASS; profil yerleşim/navigasyon/veri kuralları için 6/6 ek statik kontrol PASS. Yeni Node test dosyası yazıldı fakat tam node --test paketi bu oturumda çalıştırılmadı.
- Cloudflare branch preview URL'si TinyFish ile erişildi; ancak oturum açılmamış durumda olduğundan profil DOM'u gerçek kullanıcı oturumuyla render edilip ekran görüntüsü alınamadı. Bu nedenle gerçek hesapla masaüstü/mobil görsel kabul hâlâ BEKLİYOR. Production deploy, merge veya main değişikliği yapılmadı.

- Son test sözleşmesi düzeltmesi: profil paneli selector assertion'ı gerçek DOM selector'larına göre sadeleştirildi; commit 9bced201f6b782960de23a95d63876462aebb413. Test dosyası JS parse kontrolünden geçti; tam Node test çalıştırması hâlâ yapılmadı.

## 2026-12-31 — Tam ekran Ochre Passport ve sabit alt navigasyon / beş sekme tasarım turu
- Kullanıcı mobil alt sekme menüsünün profil paneline sabitlenmesini, profilin yan/alt boşluklu kalmasını ve tüm beş sekmenin görsel kalitesinin yetersizliğini bildirdi. ochre-id-handoff.pdf'nin 2–3. sayfa görselleri ve 4–13. sayfa şartları tekrar incelendi.
- Kök neden: mobil nav `#passport-panel` içine ekleniyordu; profil son CSS'i nav'ı `sticky` yapıyordu. Nav artık `document.body` altına ekleniyor ve `position:fixed; left:0; right:0; bottom:0` ile viewport'a sabitleniyor. Safe-area alt padding ve onay çubuğunun nav üstünde kalması korundu.
- Auth paneli gizlenip Passport açıldığında `.account-layout` ve `#passport-panel` tam viewport genişliğine geçiyor; eski 1080/640/460px genişlik sınırlaması, kart border/radius ve profile-only dar konteyner kaldırıldı. Ana hesap alanı ve profil banner'ı edge-to-edge; iç metin satırları kontrollü genişlikte.
- Beş ayrı sekme ekranı tasarımı aynı görsel sisteme taşındı: Profil (tam genişlik banner/avatar/kimlik/istatistik/XP/ayar satırları); Güvenlik (skor halkası, öneri listesi, parola checklist, MFA/kurtarma/oturum blokları); Oyunlar (son oynanan rafı, kapak ızgarası, lisans/başarım/geçmiş); Arkadaşlar (OCH-ID arama, aktif şeridi ve grup satırları); Bulut (depolama özeti, kayıt satırları, bağlı platformlar). Var olan DOM, sekme davranışı ve veri/işlem handler'ları korunarak CSS sunumu güncellendi.
- Dosyalar: site/assets/ochre-id-redesign.css, site/assets/ochre-id-redesign.js (mobil nav parent değişikliği dışında mantık değişmedi), site/account/index.html (asset cache `20261231-profile-11`), tests/ochre-id-profile-reference.test.mjs.
- Commitler: CSS 8e926c496ac2e7a45bb543421d02fcb7c812f840; nav parent 3aa1d22703530f2ad7c25cde6d3162fc98175645; asset cache bd9beffeea10be1351d51c6e7a9465f7712ee66f; regression test b2728d2e67de3c7f60bd4f8c53059d61cdf3c66b.
- Statik kontrol: 10/10 kontrol PASS; redesign JS parse PASS; test JS parse PASS; CSS brace/comment dengesi PASS. GitHub commit combined status boş; tam Node test paketi çalıştırılmadı.
- Cloudflare branch preview URL'si açıldı; fakat TinyFish fetch aynı URL'den eski profile-10 CSS/JS içeriğini döndürdü. Bu nedenle son commitlerin preview'a yayımlandığı doğrulanmadı. Oturum açılmış kullanıcı görünümü için tarayıcı ekran görüntüsü alınmadı; gerçek hesap görsel QA BEKLİYOR. Production deploy/merge/main değişikliği yapılmadı.


## 2026-12-31 — Ochre ID AAA görsel iyileştirme turu
- Kullanıcının beş hesap sekmesinin tamamını AAA düzeyinde iyileştirme talebi doğrultusunda, yalnızca sunum katmanında yeni `site/assets/ochre-id-aaa.css` oluşturuldu. Var olan `ochre-id-redesign.css` sonrasında yükleniyor; kimlik doğrulama, Supabase sorguları, veri şeması ve mevcut işlem handler'ları değiştirilmedi.
- Oturum açılmış Passport görünümünde ortak site header/topline/footer gizlenerek hesap deneyimi tam viewport'a alındı. Desktop düzeni 240px dikey sekme rayı + esnek içerik alanı; mobil düzeni viewport altına sabitlenen beş sekmeli navigasyon ve safe-area desteği.
- Profil alanında geniş banner/avatar/kimlik hiyerarşisi, üç metrik, seviye izi ve açık ayar satırları; Güvenlik'te parola/MFA/oturum/kurtarma yüzeyleri; Oyunlar'da kütüphane/lisans/başarım/geçmiş; Arkadaşlar'da arama ve oyuncu satırları; Bulut'ta kayıt/platform satırları ortak çizgi, tipografi ve keskin köşeli kontrollerle birleştirildi. Kart benzeri yüzeyler kaldırılıp satır/ayırıcı düzeni kullanıldı.
- Mobil alt boşluk düzeltildi: hesap layout'una ikinci bir alt padding eklenmiyor; yalnızca içerik alanı sabit navigasyon ve safe-area kadar güvenli boşluk bırakıyor.
- Yeni test dosyası `tests/ochre-id-aaa-design.test.mjs` eklendi; stylesheet yükleme sırası, tam ekran desktop grid, beş sekme, kart kullanmayan satır düzeni, mobil sabit nav, safe-area ve reduced-motion sözleşmesini kontrol ediyor.
- Commitler: test `dbc92df1217cb29e60a8ad3395761a0c716aab66`; AAA stylesheet `6b499241f8afbd47b899fb2b10d7196f7a0cd443`; HTML bağlantısı `fd1f82a33bbdc228e14c6314fc887cb70f4d26ae`; mobil alt boşluk `dbef4b910db3de534bae9e20f223168f249d3d44`; test sözleşmesi `75d03b1b7988644ccee1c3dded09c13a49c1262c`.
- Kaynak kontrolleri: CSS açma/kapatma parantezleri 172/172, yorumlar 1/1; sekme kapsamı, tam viewport, desktop rail, mobil sabit nav, safe-area, keskin köşeli yüzey ve reduced-motion kontrolleri PASS. Tam `node --test tests/*.test.mjs` çalıştırması ve gerçek tarayıcı ekran görüntüsü QA henüz yapılmadı. Cloudflare branch preview deployment doğrulanmadı; kullanıcı oturumuyla profil görünümü de doğrulanmadı. `main`, production ve backend değişmedi.


## 2026-12-31 — Ochre ID sekme içeriklerinin referans yapısına yaklaştırılması
- Handoff PDF'nin 6–13. sayfalarındaki kabul koşulları ve 2–3. sayfa görselleri tekrar incelendi. Beş sekmenin kendi başlığı/düzeni, gerçek veriye dayalı görünüm, son içeriği kapatmayan alt nav ve sahte istatistik göstermeme koşulları korundu.
- Oyunlar: mevcut `ochre_game_sessions` verisinden Son Oynanan yatay rafı üretildi; katalog listesine arama eklendi; her oyun için detay sheet'i oyun adı, platform, katalog durumu ve mevcut son oturum verisini gösteriyor. Sheet'teki aksiyon yalnızca kütüphanedeki ilgili oyuna geri götürür; oyun başlatma veya satın alma iddiası yok.
- Arkadaşlar: gerçek `friend-row` kayıtları gelen istekler/arkadaşlar/giden istekler olarak ayrıldı. Online presence sorgusu olmadığı için Aktif Şimdi alanında çevrimiçi durumun henüz sunulmadığı açıkça yazıyor; sahte oyuncu veya çevrimiçi durum eklenmedi.
- Bulut: mevcut `ochre_cloud_saves` listesinden kayıt alanı adedi ve son güncelleme özeti oluşturuldu. Sorgu payload boyutu veya kota döndürmediğinden sahte GB/yüzde çubuğu gösterilmiyor.
- Güvenlik: MFA durumuna göre gerçek bir öneri ve mevcut MFA kurulum butonuna giden aksiyon eklendi. Cihaz geçmişi/güvenlik olay günlüğü olmadığı için skor halkasında `—` gösteriliyor; sayısal güvenlik puanı uydurulmuyor.
- Gerçek veri handler'ları ve Supabase sorguları değiştirilmedi. Yeni sunucu alanı/endpoint/tablo eklenmedi. Arkadaş gruplaması karşılıklı dışlayıcı hale getirildi; oyun detay sheet'i Escape ile kapanıyor.
- Ek commitler: canlı veri yüzeyleri JS `3fbbd0a9e0f640d691768e7e10c5611d40829b4f`; arkadaş grup çakışma düzeltmesi JS `18700b1c906e4c75c80433c7f6570829ccf079f9`; CSS `1636c61706d70e6727e4827735ce0cf6c53356ab`; test düzeltmeleri `5f7a9c8e2fecf2a4c40e410c331532290561f63b`, `6f233dcfe436d59b7b69d41717e042baeb1aa6c5`, `b9f45c461e1c40364fb5220bb9eb32f5451b2241`, `66e9abc3d283d5b952c3c8a718f17bb5a3604a31` ve `6d633a19e1985643d364d5843f3d1d51589427f1`; JS cache HTML `cc39dbd90f9a4437fef735b63cc0cfd0a6642fa7`.
- Kaynak doğrulama: redesign JS V8 parse PASS; test dosyası modül sözdizimi uyarlamasıyla parse PASS; CSS brace/comment dengesi PASS; beş sekme, arama, son oynanan, oyun sheet'i, arkadaş grupları, bulut özeti, MFA önerisi ve dürüst güvenlik skoru statik kontrolleri PASS. Tam `node --test tests/*.test.mjs` ve gerçek tarayıcı screenshot QA henüz yapılmadı.
- Preview: `https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/` bu turda web erişiminden doğrulanamadı (Internal Error). Cloudflare branch preview deploy doğrulanmış değil. `main`, production, Supabase ve diğer backend davranışları değiştirilmedi.

- Son regresyon testi düzeltmesi `6d633a19e1985643d364d5843f3d1d51589427f1` ile gerçek friend-row ve kart ayırıcı CSS seçicilerine hizalandı; test dosyasının modül sözdizimi ve kaynak sözleşmeleri tekrar kontrol edildi. Tam Node test paketi ve browser screenshot QA hâlâ bekliyor.


## 2026-12-31 — Ochre ID motion ve performans iyileştirmesi
- Kullanıcının beş hesap sekmesinin tamamında animasyon talebi doğrultusunda site/assets/ochre-id-aaa.css genişletildi. Profil hero/kimlik/istatistik/XP/ayar satırları; Güvenlik, Oyunlar, Arkadaşlar ve Bulut bölümleri için kısa, tek seferlik giriş animasyonları eklendi.
- Sekme seçimi, mobil alt navigasyon, avatar, satırlar ve işlem düğmelerine küçük hover/active geçişleri eklendi. Animasyonlar ağırlıklı olarak opacity ve transform kullanıyor; sürekli çalışan döngü veya scroll event animasyonu eklenmedi.
- Mobil alt navigasyon ve oyun detay modalındaki backdrop-filter blur kaldırıldı; opak/yarı opak yüzey ve daha hafif gölge kullanılıyor. prefers-reduced-motion tüm yeni hareketleri ve geçişleri kapatıyor.
- Kimlik doğrulama, Supabase sorguları, hesap verisi ve işlem handler'ları değiştirilmedi. HTML'de yalnızca AAA CSS cache anahtarı 20261231-aaa-2 yapıldı.
- Yeni regresyon sözleşmesi: tests/ochre-id-motion-performance.test.mjs. Commitler: test 24d96eae2846f11961556fe92b0acce599027359, test doğrulama düzenlemesi 06d8cefa2bb24d31a90a51036284a234f957d9ae, CSS 8bf17a19f2c75078a3dc7970a32ac082505639c9, HTML cache aaea1f9251dac44852b249b84987e395abdc06a0.
- Kaynak kontrolleri: beş sekme animasyon kapsamı, compositor keyframe kuralları, sonsuz animasyon bulunmaması, mobil nav/modal blur kaldırılması, reduced-motion, cache anahtarı, redesign JS parse ve CSS brace dengesi dahil 10/10 PASS. Tam node --test tests/*.test.mjs paketi bu ortamda çalıştırılmadı.
- Gerçek tarayıcı ekran görüntüsü, mobil cihaz FPS/performans ölçümü ve Cloudflare Pages branch preview yayını henüz doğrulanmadı. main, production ve backend değiştirilmedi.


## 2026-12-31 — Ochre ID handoff birebir yerleşim düzeltmesi
- Kullanıcı geri bildirimi: önceki animasyon odaklı commitler görünür hizalama sorunlarını çözmedi. Yeniden açılan 13 sayfalık ochre-id-handoff.pdf esas alındı; özellikle sayfa 2–3 ekran referansları ve sayfa 4–13 ayrıntılı kurallar.
- Önceki sürümün sorunu: mevcut eski hesap CSS'i, redesign CSS'i ve AAA CSS'i üst üste biniyordu; son AAA turu ana geometriyi düzeltmek yerine yalnızca hareket eklemişti. Önceki preview da eski CSS/JS sürümünü sunuyordu; yeni branch commit'inin preview'a dağıtıldığı kanıtlanmamıştı.
- site/assets/ochre-id-aaa.css tek bir tutarlı sunum katmanı olarak baştan yazıldı. Tüm hesap öğeleri border-box; profil hero açıkça block/relative, padding 0 ve sabit geometriye sahip. Avatar ve kimlik aynı hero içinde kontrollü konumlandırıldı. OCH-ID tek satır flex; kopyala ve aktif durum öğeleri taşmayı engelleyecek şekilde sabitlendi. İstatistikler tam üç sütun, XP çizgisi tam genişlik ve profil satırları hizalı.
- Navigasyon PDF'ye göre masaüstünde üstte yatay ve sticky değil; mobilde ekranın altına sabit beş sekme, safe-area desteği ve içerik alt boşluğu var. Profil başlığı yalnızca Profil ekranında; diğer dört ekran kendi başlıklarıyla açılıyor.
- Güvenlikte skor/öneri, parola/MFA bölümleri; Oyunlar'da arama, son oynanan rafı ve kompakt iki sütun kapak kütüphanesi; Arkadaşlar'da arama/aktif durum/gruplu satırlar; Bulut'ta depolama özeti/kayıt/platform listesi düzenlendi. Avatar seçimi mobilde tam ekran sheet, masaüstünde modal ve dört sütunlu 12 simge ızgarası.
- Renk paleti #101014 / #18181C / #20232A / #EDEDEF / #D9A441; gereksiz kart çerçeveleri azaltıldı. Animasyonlar 200–300ms, opacity/transform odaklı; sonsuz animasyon yok; reduced-motion korunuyor.
- Auth, Supabase sorguları, veri şeması ve mevcut işlem handler'ları değiştirilmedi. site/account/index.html yalnızca AAA stylesheet cache anahtarını 20261231-handoff-1 yaptı.
- Testler: tests/ochre-id-handoff-layout.test.mjs eklendi; tests/ochre-id-aaa-design.test.mjs ve tests/ochre-id-motion-performance.test.mjs handoff kriterlerine güncellendi. Kaynak sözleşmesi kontrolleri 16/16 PASS; ek test regex kontrolleri PASS; redesign JS parse PASS; CSS brace dengesi PASS. Tam node --test tests/*.test.mjs çalıştırması bu ortamda yapılamadı (GitHub clone DNS erişimi yok).
- Commitler: yeni layout test a432254ed77bd8d96068237cff928d2602e06cab; AAA CSS 224ff99f7efc5f11eb25d26fefc6b5c3a4863a0a; eski test güncellemesi 64a87e4d45d57020a3b25da2cf5aef68c32107a8; motion test c565ae369277bccdd34f5d6cfc35de3c10827978; HTML cache 933d7385994fbb735d0d387459d18be367290cab; handoff test selector fix 6e19b450e9343a38dced3874c33cbb023c875bd8.
- Cloudflare Pages preview bu oturumda doğrulanamadı; web erişimi preview hostuna Internal Error verdi. TinyFish browser QA cüzdan bakiyesi yetersiz olduğundan çalıştırılamadı. Masaüstü/mobil gerçek ekran görüntüsü ve 390px cihaz kabul testi bekliyor. Production deploy, merge, main ve backend değişikliği yapılmadı.


- Son ince ayar: sekme içeriği animasyonu artık `is-active` sınıfıyla her sekme açılışında yeniden tetikleniyor; commit 944a55f8e8497a6ccbf2117eab8b832edeb1477f. Avatar modal test seçicileri gruplanmış CSS kurallarına uyarlandı; commit 246720d2d62602318403d64819e029dfe6e61aaf. Son statik doğrulama 23/23 PASS; tam Node test paketi ve gerçek tarayıcı görsel QA hâlâ bekliyor.


## 2026-12-31 — Ochre ID Step 1 (scope-limited)
- Kullanıcı talimatı: bundan sonra her seferinde yalnızca tek adım; bitince preview ve kullanıcı onayı bekle. Adım 1 kapsamı: #101014 zemin, #18181C/#20232A yüzey, #D9A441 vurgu; mobil sabit Profil/Güvenlik/Oyunlar/Arkadaşlar/Bulut alt sekmeleri; Profil başlığı yalnız Profil sekmesinde; profil düzeni PDF ilk görseline göre.
- site/assets/ochre-id-aaa.css içinde yalnız profil hero geometrisi, profil başlığı görünürlüğü, mobil alt navigasyon rengi ve istenen palet düzeltildi. Banner 44px, profil alanı 78px, taşan avatar 48px; isim avatarın sağına hizalandı; istatistikler ortalandı ve profil satırları sıkılaştırıldı.
- Mobil alt sekme sırası mevcut JS tanımında zaten doğruydu ve sabit alt konum korunuyor. Başlığın yalnız Profil sekmesinde gösterilmesi mevcut JS passportTitle.hidden davranışıyla korunuyor; yalnız CSS görünürlük çakışmasına karşı netleştirildi.
- Auth, Supabase, hesap işlem kodları, Güvenlik/Oyunlar/Arkadaşlar/Bulut içerikleri ve avatar seçim ekranı değiştirilmedi. main ve production'a dokunulmadı.
- Cloudflare Pages branch preview URL'si HTML ve güncel CSS asset'i üzerinden doğrulandı: https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/ (stylesheet cache key 20261231-step1-1 ve yeni 78px/44px profil geometrisi sunuluyor). Sayfa oturumsuz durumda auth panelini gösterdiğinden profil ekranı için girişli tarayıcı oturumu gerekir. 390px gerçek tarayıcı ekran görüntüsü TinyFish QA aracı cüzdan bakiyesi -$0.28 olduğu için alınamadı; ekran görüntüsü QA'sı tamamlanmış sayılmıyor.


## 2026-12-31 — Ochre ID profile showcase correction
- Kullanıcı, önceki profil sekmesinin ayarlar formu gibi göründüğünü belirtti ve profilin oyuncu vitrini olarak yeniden düzenlenmesini istedi. Kapsam yalnızca Profil sekmesi; diğer sekmelerin içerikleri, Auth, Supabase ve hesap backend'i değiştirilmedi.
- site/assets/ochre-id-redesign.js: profil üst alanı, üç yuvarlak metrik hapı, Vitrin / Son Aktivite / Arkadaşlar alanları ve ayrı Profili Düzenle sheet'i oluşturuldu. Avatar seçimi mevcut avatar sheet'ine yönleniyor; görünen ad formu, ülke seçimi ve çıkış işlemi düzenleme sheet'ine taşındı. Profilde eski ayar satırları, servis durum satırları ve tablo istatistikleri artık render edilmiyor.
- Vitrin yalnızca mevcut achievement-row.unlocked kayıtlarını gösterir. Arkadaş şeridi yalnızca kabul edilmiş arkadaşları kullanır; avatar baş harfleri gerçek görünen addan üretilir ve çevrimiçi durumu bilinmediği için nokta nötr renktedir. Seviye yalnızca mevcut stat-level kaynağı data-available=true ise gösterilir. Başarım/arkadaş sayıları gerçek liste satırlarından hesaplanır.
- Son aktivite yalnızca gerçek oyun oturumlarından üretilir. Mevcut aktivite verisinde oyun kapağı görsel URL'si bulunmadığı için sahte kapak resmi üretilmedi; gerçek oyun adı/platform/zaman bilgisi metin tabanlı yatay aktivite yüzeyinde gösterilir. Veri yoksa tek satırlı boş durum kullanılır.
- site/assets/ochre-id-aaa.css: banner 96px, yuvarlak avatar 84px ve banner altına taşan konum; isim/kullanıcı/ülke bayrağı; metrik hapları; vitrin bölümleri; sheet ve 390px taşma koruması eklendi. Önceki palette ve sabit alt sekmeler korundu.
- site/account/index.html stylesheet cache anahtarı 20261231-showcase-1 yapıldı.
- tests/ochre-id-handoff-layout.test.mjs profil showcase/sheet/boş durum sözleşmelerini kapsayacak şekilde güncellendi.
- Değişiklik commitleri: JS f85ccd1, 7194e33, 2fd0af0, 99d32cc, 6bbbca2, 7c4b61f; CSS ef7d128, 9e622a7, 74cee49; HTML 41d78f4; test 465046b, d6d4394, ae1ea03, 9141cda; JS follow-ups d88d4e1; final HTML cache refresh 308952c.
- Kaynak incelemesi: CSS brace sayısı 374/374. Tam Node test paketi ve gerçek 390px tarayıcı screenshot QA bu ortamda henüz çalıştırılmadı; container DNS çözümlemesi raw.githubusercontent.com için başarısız oldu. Cloudflare branch preview'da yeni HTML asset cache anahtarları, profil showcase JS ve 96px/84px CSS değerleri TinyFish fetch ile doğrulandı. Preview oturumsuz açıldığı için girişli profil ekranının gerçek görüntüsü alınmadı; kullanıcı görsel kontrolü bekliyor. main, production, Auth ve Supabase değiştirilmedi.


## 2026-12-31 — Ochre ID profile cleanup revision
- Kullanıcı, profil vitrininin eski ayar/istatistik arayüzüyle üst üste durmamasını istedi. Yalnız Profil görünümü ve ilgili profil CSS/JS değiştirildi; diğer sekmelerin içerikleri, Auth, Supabase ve hesap backend'i değiştirilmedi. main ve production değişmedi.
- `site/assets/ochre-id-redesign.js`: profil başlığı/istatistik satırlarının görünür eski katmanı kaldırıldı; `.player-stats` gizli veri kaynağı olarak korunuyor, çünkü `ochre-id.js` oyun/XP/seviye verilerini bu DOM ID'lerine yazar. Gerçek seviye `#stat-level[data-available=true]` üzerinden seviye hapına aktarılıyor; raporlanmış seviye yoksa `—` gösteriliyor. Eski Lv.1 varsayılanı gerçek seviye gibi sunulmuyor.
- Profili Düzenle kontrolü 18px kalem ikonlu küçük hap olarak değiştirildi; avatar kalem rozeti kaldırıldı. Profil alt sekmesi kare simgeden kişi simgesine dönüştürüldü. JS tarafından oluşturulan SVG'lere width/height nitelikleri veriliyor; sonradan eklenen SVG'ler için de boyut normalizasyonu var.
- Ochre ID kopyalama butonunun metni ekran okuyucuya özel; ikon 18px, ID metni flex satırında tam metin ve buton ayrı sağ uçta. Banner 96px ve 14px yuvarlak köşe. Vitrin başlıkları inherit sans-serif, 17px; ikonlar 18px; bölüm aralıkları ve boş durum aralığı daraltıldı.
- `tests/ochre-id-handoff-layout.test.mjs` bu görsel/DOM sözleşmelerini kapsayacak şekilde güncellendi. Test komutu bu ortamda henüz çalıştırılmadı; statik kaynak kontrolleri ve preview asset doğrulaması bekleniyor.
- Commitler: test RED `dcf4db2`; JS `551e12d`, `05e65d5`, `4651b47`; CSS `edaff4c`; test düzeltmeleri `9d14b24`, `d76040d`, `554b8f5`; HTML asset cache `0ac4e09`.

- Son doğrulama: Cloudflare Pages branch preview HTML ve cache-bust edilmiş JS/CSS asset URL'leri TinyFish fetch ile açıldı; yeni cache anahtarı `20261231-profile-cleanup-1`, kişi ikon yolu, 96px yuvarlak banner, kompakt hap ve gizli istatistik veri kaynağı sunuluyor. Gerçek oturum açılmış profil ekranı screenshot QA hâlâ yok; preview fetch oturumsuz HTML'i gösteriyor ve önceki browser otomasyon aracı bakiye hatası vermişti. Tam test suite çalıştırılmadı. `main`/production'a deploy veya commit yok.

## 2026-12-31 — Ochre ID supplied design / Step 1: shell + Profile
- Kullanıcı dört parçalı tasarım referansını tamamladı ve yalnızca Adım 1 (kabuk + Profil) uygulanmasını istedi. Renkler ve ölçüler kullanıcı referansındaki değerlerle eşlendi; diğer sekmelerin içeriklerine dokunulmadı.
- site/assets/ochre-id-redesign.js: Profil vitrini, gerçek DOM/Supabase kaynaklarından dört istatistik, gerçek seviye ve XP metni, mevcut başarım kayıtlarından kazanılmış/kilitli rozet yuvaları, mevcut oyun kataloğundan oyun satırı ve Arkadaşlar sekmesine yönlenen davet yüzeyi olarak düzenlendi. Profili Düzenle formu mevcut sheet içinde kaldı. Auth/Supabase sorguları ve işlem handler'ları değiştirilmedi.
- site/assets/ochre-id-aaa.css: kullanıcı paleti, 430px mobil içerik sınırı, 20px yatay boşluk, 110px alt güvenlik boşluğu, sabit alt navigasyon, 96px banner, 84px taşan avatar, dört sütun istatistik ve referanstaki yatay hap/kart stilleri eklendi. XP yüzdesi için doğrulanmış eşik bulunmadığından doluluk yüzdesi uydurulmadı; gerçek XP metni gösterilir.
- site/account/index.html: yalnız stylesheet cache anahtarı yenilendi.
- Commitler: JS a8061daad5e8d50eba7b7c26ca8bbf14379d10c1; CSS 666528c881dcb6a4e1497d5eb3f734b3c8053cab; HTML fd53cba06af55721667485642230a7398ed662bc; son CSS düzeltmesi ve SVG ölçü normalizasyonu bu kayda ekleniyor.
- Test paketi ve giriş yapılmış profil ekranı screenshot QA henüz tamamlanmadı. Cloudflare preview asset doğrulaması bekleniyor. main, production, diğer sekmeler ve hesap backend'i değiştirilmedi.

- Regresyon düzeltmesi: mevcut `onPassport()` çağrısının uyumluluğu için `refreshShowcase` alias'ı korundu; arkadaş metriği yalnız kabul edilmiş arkadaş satırlarını sayıyor. JS asset cache anahtarı Step 1 sürümüne yükseltildi.
- Son responsive doğrulama düzeltmesi: masaüstü üst navigasyonu statik kaldı; yalnız mobilde beşli alt navigasyon sabit. Gerçek XP değeri 0 XP ise de aynen gösterilir; doğrulanmamış yüzde barı doldurulmaz.

## 2026-12-31 — Ochre ID profile shell correction
- Kullanıcı geri bildirimi: girişli hesap görünümünde üstteki Ayarlar, Hesap ve açık/koyu tema kontrolleri kaybolmuş; gereksiz Profil başlığı ve dikey boşluklar vardı. Avatar banner altında sola alınmalı, Ochre ID oyuncu adının sağında aynı satırda görünmeli.
- site/assets/ochre-id-aaa.css: passport görünümündeyken #of-site-header üzerindeki gizleme kaldırıldı; ortak üst çubuk geri getirildi ve z-index/konumlandırma tanımlandı. Gereksiz üst başlık alanı 44px'e indirildi; profil banner'ı 96px ve 16px yuvarlak köşeli; avatar sola hizalandı. Kimlik satırı oyuncu adıyla aynı flex satırına taşındı ve tam ID metninin kırılmasına izin verildi.
- site/assets/ochre-id-redesign.js: Ochre ID öğesi oyuncu adı satırına alındı; kullanıcı adı alt satırda kaldı.
- site/assets/shared-layout.js: yalnız /account/ rotasında ortak üst çubuktaki hesap bağlantısı yeniden Hesap olarak gösteriliyor ve hesap rotasında kalıyor. Diğer site rotalarının header davranışı değiştirilmedi.
- site/account/index.html: yalnızca ilgili CSS/JS cache anahtarları yenilendi.
- tests/ochre-id-handoff-layout.test.mjs: ortak header'ın görünür kalması ve Ochre ID'nin isim satırında olması için regresyon sözleşmesi eklendi.
- Commitler: test 162434e9528c94256e13f6f34ae84474df88b42e; profil JS 7cf3c0fb6ab6546a409bd3f1daa50e8231f4909a; header e925705cbbf34bf5d983268fea49347779236368; CSS 1ef7f3ae21c0f195aa602af9d560863d92244b14 ve follow-up 0c5f3e2a1fb7dd215427c4d97a4d3aa87b2632e2; HTML cache 38a7ae3223b10830b779d8b509879696405ec292.
- Bu aşamada Güvenlik, Oyunlar, Arkadaşlar ve Bulut panellerinin içerikleri, Auth/Supabase ve backend değiştirilmedi. main ve production değiştirilmedi. Gerçek oturumlu tarayıcı screenshot QA ve tam Node test paketi henüz çalıştırılmadı.

## 2026-12-31 — Discord-inspired Ochre ID profile identity
- User requested review of Discord's profile identity and editor before modifying Ochre ID. Reviewed Discord's official Custom Profiles support guide and official profile customization article. Applied the structural patterns only: clear avatar/display-name/username hierarchy, preview-first editor, and a single obvious profile-edit entry point. Did not copy Discord assets or add paid cosmetics.
- `site/assets/ochre-id-redesign.js`: removed the top `Profili Düzenle` control and hid the redundant `.passport-top` row. The profile avatar is now the sole entry point to the profile editor sheet. The sheet includes a live avatar/name/username preview, avatar selection, existing display-name form, read-only actual Ochre username, country selection, and sign-out. Selecting an avatar returns to the editor sheet. No username mutation or auth/backend behavior was added.
- `site/assets/ochre-id-aaa.css`: refined the profile identity geometry and typography; avatar left aligned and overlapping the 96px banner; display name and full Ochre ID share a responsive row; username sits directly below in muted text. Reworked editor preview, avatar action, read-only username row, and form controls. Responsive <=420px rules retained.
- `site/account/index.html`: refreshed profile JS/CSS cache keys to `20261231-discord-profile-1`.
- `tests/ochre-id-handoff-layout.test.mjs`: added a regression test for the single avatar entry point, removal of top edit control, profile preview, and read-only username.
- Commits: RED test `c43a4d3e1529faa55d8564f593b667d1243b5833`; JS `afc0cbfd858578606d012c43e1f1dd5aeb996291`; CSS `d8dc7a206886d827dc319065fc8b7c35e8d1bebb`; HTML `4e6e22232a64b0517fa04780b92ffdb08b541527`; test alignment `fc486645e6b1e4b69a0ce8c95f86616d5cb4c3f7`.
- No other tab content, Auth, Supabase or backend changed. No main commit or production deploy. Automated Node tests and authenticated visual screenshot QA remain unverified.

- Follow-up accessibility refinement: avatar button accessible name now describes its actual action (opens profile editing) and identifies the current avatar; commit `e035225438867ff92282631c2b60db62e9fe9b3d`.
- Final verification status: source-level assertions confirm the old top edit control is absent, `.passport-top` is hidden, avatar opens the editor sheet, editor preview/read-only username exist, avatar selection returns to the editor, and CSS has left-aligned avatar/name/ID plus <=420px rules. Runtime Node tests and screenshot were not run in this environment.

## 2026-12-31 — Ochre ID game-oriented profile showcase alignment
- User approved the avatar/name identity area and requested a research-led redesign of the showcase below it, using game-platform references rather than Discord alone. Scope remains only the Profile tab's showcase area.
- Research references: Steam's official profile features describe Game Collector, Achievement Showcase, badges, backgrounds and player-selected game items; Steam's community FAQ explains showcases for favorite games, achievements and screenshots; Ubisoft profile design research identifies accomplishments/stats, social connections and privacy as key player priorities. Adapted these information patterns without copying platform branding or inventing unsupported game services.
- site/assets/ochre-id-redesign.js: renamed the showcase sections to Başarımlar / Öne Çıkan Oyun / Son Aktivite / Arkadaşlar. Added a compact recent-activity list sourced only from existing .activity-row / [data-activity] records; the section updates through the existing MutationObserver and shows a truthful empty state when no play sessions exist. Existing achievement/game/friend data sources and profile editor behavior remain unchanged.
- site/assets/ochre-id-aaa.css: normalized the four metric columns; achievements use a centered four-column grid; featured game uses a consistent image/text row without a synthetic cover; recent activity uses aligned title/detail/duration columns and separators; friend invitation uses an aligned open row rather than a heavy card. Added narrow-screen spacing rules.
- site/account/index.html: refreshed the profile JS/CSS cache key to 20261231-game-showcase-2.
- tests/ochre-id-handoff-layout.test.mjs: added regression contracts for section hierarchy, real activity source/empty state, MutationObserver refresh, achievement grid, activity row alignment and featured-game layout.
- Commits: RED test 0a26987e5bf6a06ba673b40d577b5a9c189ee329; JS ef6c1653c8b7312324a60b57e3f8d9d507927b04; CSS 28eabcda02ac7a5adc6f1529cc026d86f67db6ca; test alignment 2f8eaaa3e8524452ddb2f0ee79cd0cae91ea33b2, 0c82bc0daa5d7c4e286fcffe69df27a0abb41aca; HTML cache df7b6da559ce7c016371e36556f3cb38893f2276.
- Source checks: 13/14 simple static assertions passed on first pass; the remaining check inspected test-regex source text rather than executing the test. CSS braces balanced 582/582. Full Node test suite was not run. Authenticated visual screenshot QA and fresh Cloudflare preview deployment were not verified; no Actions run was started.
- No changes to main, production, Security/Games/Friends/Cloud tabs, Auth, Supabase, APIs, database, or account backend.

- Verification follow-up: after correcting the regression assertion patterns, all 12/12 final source-level checks passed; the browser JS and test body passed syntax compilation checks (test imports/module context were excluded for the syntax-only check). The Node test suite itself was not executed, so no test-pass claim is made. The final memory-only commit is 67cef765d26fc71baef6af7c7f9960e83752fd80.


## 2026-12-31 — Ochre ID showcase and friends-list refinement
- User requested one centered divider between profile level/statistics and the showcase; a richer, non-empty presentation for Achievements / Featured Game / Recent Activity; removal of the Friends section from the profile; and removal of the player-ID search form from the Friends tab, with the remaining list using the freed space.
- `site/assets/ochre-id-redesign.js`: removed the profile Friends showcase and friend-count metric (friends remain available in the Friends tab); the profile now shows three statistics. Achievements render verified/total progress plus up to three real catalogue entries with description, game and verification status; when no catalogue exists, a descriptive truthful empty state appears. Featured Game uses actual library metadata and a generated typographic monogram (not fabricated cover art), with a library navigation action; empty library state is explicit. Recent Activity shows up to three real sessions with platform/date/duration and a descriptive empty state. MutationObserver watches only achievement/game/activity sources.
- `site/account/index.html` and `site/assets/ochre-id.js`: removed the Friends-tab player-ID search form and its submit handler, avoiding a null form listener. Friend records and accept/decline/remove actions remain. The no-friends state now explains where incoming/outgoing/accepted connections appear.
- `site/assets/ochre-id-aaa.css`: removed the double horizontal rule; stats no longer draw a bottom border and a single 84px divider is centered above the showcase. Added aligned achievement detail rows, game feature/empty states, activity timeline/empty state, and a full-width friends list with a deliberate empty state and expanded vertical space. Removed obsolete friend-search responsive rules and preserved mobile safe-area padding.
- `tests/ochre-id-handoff-layout.test.mjs`: updated stale assertions and added contracts for three showcase sections, real data/empty states, centered divider, removal of friend search and retention of friend-list actions.
- Relevant implementation commits: showcase JS `1e4a233a45029605789b752720997c04fb7c723d`; friend-search handler and empty state `cfedc1496bbb1ca9753ef442b26a19d534b2b9d7`; search markup `56be87fca87308d379208ea33f663c5a83426287`; showcase CSS `fb9590ab161b530a563c483aa2181c1a8f51f5dd`; centered-divider correction `fd769b0f4d740517bc1d69260cfe8d5bb2ae4c3f`; mobile safe-area `35b8e86a7be55216bf4c72afc16fa0fcbe0b4a6c`; obsolete search CSS removal `45561f9a17c5f62e4804ea85e2b71cbaab5e73a7`; final cache refresh `3de5ee6a83ed27c70d5f50cd2149837239900aad`; regression test updates `d13e58a50c47e89abf8653d83c10d99948d53b83`.
- Verification: all 18 existing + updated regression contracts passed in a local in-memory harness; both browser scripts and test source passed syntax compilation checks; CSS braces balanced 649/649; no friend-search references remain in HTML, JS, or CSS. The Node test runner itself was not executed. Browser visual QA could not start because TinyFish wallet balance was -$0.28; no screenshot or authenticated visual verification was produced. Fresh Cloudflare preview deployment status is unverified.
- No changes to `main`, production, Auth, Supabase schema/data, friend records, or other tabs' contents. Friends tab itself and existing friend list actions remain.

- Final cleanup follow-up: removed the remaining obsolete `.friend-search-row`, `.id-showcase-friend-status`, and `.id-profile-invite` CSS rules. Updated all three account asset cache keys to `20261231-friends-cleanup-5`. Latest CSS commit `2852421b89344d9af0284b6f40858b7d5f13c2af`; latest HTML/cache commit `0e2154a9ea8bd35157f4d206383352487340d408`. Final in-memory regression harness re-run: 18/18 checks passed; JavaScript/test syntax checks passed; CSS braces balanced 638/638; no friend-search or profile-friends remnants remain in HTML/JS/CSS. Browser screenshot QA remains blocked by TinyFish wallet balance (-$0.28); no screenshot or preview deployment verification was produced.


## 2026-12-31 — Ochre ID profile layout and MFA RLS correction
- Branch: `feat/ochre-id-profile-aaa`; main and production were not changed.
- Profile achievements: changed the showcase body from a narrow four-column grid to a full-width single-column flow. Achievement text now uses a horizontal icon / copy / status row; the empty catalogue message spans the full width.
- Recent activity: the empty state now includes a compact three-field preview (game, platform, duration) with em dashes. This is explicitly an empty-state guide, not fabricated session data.
- Avatar editor: changed the profile editor from a bottom-anchored sheet to a centered modal on desktop and mobile, with a bounded scroll area and rounded panel.
- Diagnosed the player-profile warning from Supabase Postgres logs: `42501 permission denied for table mfa_factors`. The restrictive `require_aal2_for_mfa_enabled_users` policy directly queried `auth.mfa_factors`, but client roles must not receive direct access to that Auth table.
- Added migration `20261231190000_fix_mfa_rls_factor_access.sql`: created `private.user_has_verified_mfa_factor()` as a narrowly scoped SECURITY DEFINER SQL function, fixed `search_path` to empty, checks only `auth.uid()`, returns only a boolean, revokes PUBLIC/anon execution, and grants execution only to authenticated. Updated the existing MFA policy on all eight affected player-data tables to use this helper. No direct SELECT grant on `auth.mfa_factors` was added.
- Added migration `20261231190500_grant_profile_display_name_client_access.sql`: grants only column-level INSERT on `ochre_profiles.user_id` and UPDATE on `ochre_profiles.display_name` to authenticated. Existing own-profile RLS policies remain in force; no table-wide write grant was added.
- Supabase migrations recorded as `fix_mfa_rls_factor_access` and `grant_profile_display_name_client_access` (versions `20261231183912`, `20261231184053`).
- Database verification: authenticated role can execute the private MFA helper; anon/PUBLIC cannot; authenticated still cannot SELECT `auth.mfa_factors`; all eight MFA policies reference the helper and none directly query `auth.mfa_factors`. A rollback-only authenticated transaction successfully inserted a missing profile row and updated its display name. No new `permission denied for table mfa_factors` log entry appeared in the five-minute post-fix check.
- Source verification: 16/16 custom static checks passed; redesign JS parses; regression test source parses; CSS braces balanced. The Node test runner itself was not executed.
- Security advisor still reports three RLS-enabled server-only tables without client policies (`ochre_auth_handles`, `ochre_auth_rate_limits`, `ochre_recovery_codes`) and leaked-password protection disabled; these were not changed by this task.
- Visual browser screenshot QA and Cloudflare preview deployment status remain unverified. Known preview URL: `https://feat-ochre-id-profile-aaa.ochre-foundry.pages.dev/account/`.
- Latest feature branch commit: `2126469d675e08376236e6bee3802e7fc4db140e`.


## 2026-12-31 — Ochre ID compact header and settings entry
- Branch: `feat/ochre-id-profile-aaa`; main and production were not changed.
- Account page top bar: removed the global settings gear; action order is theme toggle, player avatar shortcut, menu button. The global navigation link row is hidden on the account page until the menu button is pressed. The player shortcut mirrors the selected profile avatar and returns to the Profile tab when clicked while signed in.
- Profile tab: restored a compact `Profili Düzenle` action and placed a small settings gear immediately beside it. The gear opens the existing settings drawer through delegated `data-open-settings` handling; focus returns to the initiating gear when the drawer closes. The action row is hidden on non-Profile tabs.
- Menu presentation: on the account page, menu links are simple horizontal rows with thin separators; removed the large card backgrounds, borders, rounded corners and shadows. Settings category, language and preference rows use the same line-based treatment in both themes.
- Recent Activity: removed the empty-state game/platform/duration placeholder row and all related CSS. The empty state now ends directly after its explanatory copy and no longer reserves a second row or tall minimum height.
- Files changed: `site/assets/shared-layout.js`, `site/assets/shared-layout.css`, `site/assets/ochre-id-redesign.js`, `site/assets/ochre-id-aaa.css`, `site/account/index.html`, and `tests/ochre-id-header-layout.test.mjs`.
- Account asset cache keys refreshed to `20261231-account-header-2`.
- Verification: 13/13 source-level checks passed; shared layout and profile redesign JavaScript parse; regression test source parses; CSS braces balanced. The Node test runner itself was not executed. Browser screenshot QA and fresh Cloudflare preview deployment status remain unverified.
- No changes to Auth, Supabase, database data, other account tab content, main or production.


## 2026-12-31 — Account menu, profile divider and activity spacing follow-up
- User reported remaining empty space beneath the Recent Activity empty-state copy, missing divider rules under profile statistics and achievements, an oversized/overflowing tree ornament in the theme control, and a menu with no Settings entry and excessive empty lower space.
- `site/assets/ochre-id-aaa.css`: removed the short decorative separator above the showcase; added a full-width divider beneath the three profile statistics and retained a single full-width divider beneath Achievements. Removed bottom padding/border from the final Recent Activity section and its empty state so it ends immediately after the explanatory copy.
- `site/assets/shared-layout.css`: reduced the Ulukayin tree ornament to 10×12px and inset it 7px from the right and 6px from the bottom, keeping it fully inside the theme button.
- `site/assets/shared-layout.js`: added a bottom-pinned Settings row only to the account-page menu. It opens the existing settings drawer through the existing delegated `data-open-settings` handler. Closing settings returns keyboard focus to the menu button rather than a hidden menu item.
- `site/account/index.html`: refreshed shared header assets and profile CSS cache keys.
- `tests/ochre-id-header-layout.test.mjs`: added source contracts for the menu Settings action, contained tree ornament, profile dividers, and compact Recent Activity ending.
- Scope remains account header/menu and Profile showcase spacing only. No Auth, Supabase, backend, other tabs, main branch or production changes. Browser screenshot QA and fresh Cloudflare deployment status remain pending.


## 2026-12-31 — Ochre ID Profile AAA visual pass
- User approved expanding the entire Profile tab before moving to other account areas. Scope: Profile identity/cover/avatar, level and XP presentation, player metrics, achievements, featured game, recent activity, and the profile editor controls only.
- Read `SITE_MEMORY.md` and the latest feature-branch history before editing. Branch head before this task: `9ed7dbc015bfa4f7f89722ca58205ce507dfc6a4`.
- `site/assets/ochre-id-aaa.css`: added a consolidated final visual layer for a cinematic cover using existing Kokvara artwork and the existing Ulukayin nine-branch emblem; strengthened avatar/name/Ochre ID hierarchy; refined level/XP and three metric columns; upgraded achievement, featured-game and activity typography/spacing; added desktop two-column showcase composition, mobile breakpoints down to 320px, light-theme contrast, keyboard focus and reduced-motion behavior. No synthetic player metrics or progress percentages were introduced.
- `site/account/index.html`: refreshed only the Profile CSS cache key to `20261231-profile-aaa-1`.
- `tests/ochre-id-handoff-layout.test.mjs`: added source contracts for existing artwork use, identity/progression/showcase layout, desktop/mobile breakpoints, light theme and cache key.
- No JavaScript, Auth, Supabase, database, backend, security, Games, Friends, Cloud, Store, account header/menu, main branch or production changes.
- Browser screenshot QA and fresh Cloudflare preview deployment status remain unverified. No Actions workflow or production deployment was started.

- Test-contract cleanup: the new AAA profile regression test uses direct source inclusion assertions to avoid fragile escaped regular-expression patterns. Runtime Node test execution remains unverified.


## 2026-12-31 — Ochre ID Security AAA visual pass
- User approved completing the entire Security tab before moving to other account areas. Scope: security overview, account credentials, password policy feedback, email change, authenticator-based two-factor authentication, recovery codes, other-device session revocation, and account-data export presentation.
- `site/assets/ochre-id-redesign.js`: added a live security overview immediately beneath the Security tab heading. It reads the existing MFA state label/class and updates the recommendation/action copy for enabled, disabled, checking, and unavailable states. The action only scrolls/focuses the existing authenticator controls; it does not enroll or disable MFA automatically. No numeric security score or fabricated status was added.
- `site/assets/ochre-id-aaa.css`: expanded the security visual hierarchy, credential form grids, MFA status treatment, recovery-code list, session controls, focus states, and mobile layouts; added explicit light-theme contrast overrides. Kept the existing line-based design language without introducing card stacks.
- `site/account/index.html`: refreshed only the account redesign JS and account AAA CSS cache keys to `20261231-security-aaa-1`.
- `tests/ochre-id-handoff-layout.test.mjs`: added regression contracts for the live overview, truthful state handling, absence of an invented security score, theme styles, responsive breakpoints, and asset cache keys.
- Auth, Supabase, database schema/data, password/recovery/MFA/session handlers, Profile, Games, Friends, Cloud, Store, main, and production were not changed. No Actions workflow or deployment was started. Browser screenshot QA and fresh Cloudflare preview deployment status remain unverified.


## 2027-01-01 — Ochre ID Security visual refinement after reference research
- User said the first Security AAA pass looked untrustworthy and visibly AI-generated; requested real-world design research before another implementation.
- Research reviewed: UI Patterns account security overview and account-security pattern catalog; Bitwarden/1Password security settings comparisons; 1Password product/security UX; UX Patterns account-settings guidance. Key findings: real settings interfaces prioritize clear per-setting status, actionable controls, compact text hierarchy, explicit labels rather than decorative scores/icons, and responsive rows. Sensitive changes should remain behind existing re-authentication flows; destructive actions should be confirmed.
- Branch feat/ochre-id-profile-aaa; read current SITE_MEMORY.md, latest branch commits, and current Security HTML/JS/CSS before editing.
- Replaced the oversized shield/ring motif with a restrained text-first sign-in status row. The row reflects the existing MFA state only (enabled, disabled, checking, unavailable) and its action focuses the existing MFA controls.
- Reworked Security typography, field labels/inputs, MFA state, recovery-code presentation, session revocation, and data-export rows toward a sober account-settings interface: consistent thin dividers, neutral control styling, clear labels, less decorative emphasis, and narrower mobile layouts.
- Changed the Security heading to “Giriş ve hesap güvenliği”; updated only the account redesign JS and AAA CSS cache keys to 20270101-security-refined-1.
- Updated the Security regression test to assert the restrained overview and absence of the old decorative ring or fabricated score.
- No Auth handlers, Supabase, database schema/data, security actions, Profile, Games, Friends, Cloud, Store, main, or production changes. Browser screenshot QA and Cloudflare preview deployment remain unverified.

- Follow-up source inspection found an older duplicate Security overview block later in the same redesign script; it injected a decorative empty shield/ring (—) in addition to the newer overview. Removed that duplicate block and all obsolete ring styling, which was the main source of the artificial-looking security graphic.


## 2027-01-01 — Ochre ID Security telemetry dashboard
- User requested a more convincing cybersecurity control-center atmosphere with statistics and ratios, emphasizing that the data must be real and reliable.
- Read the current feature-branch SITE_MEMORY.md, account HTML, redesign JS/CSS, Auth JS and the Security regression test before editing. Research references: OWASP Session Management and Authentication guidance, OWASP MFA guidance, and NIST SP 800-63B-4 (2025).
- Added a data-bound Security Operations dashboard. Its baseline-control ratio is calculated only from readable verified TOTP MFA status and, when the account actually uses email, email-verification status. The UI explicitly scopes the percentage and says it is not an overall security score or threat-detection result.
- Added read-only telemetry from the authenticated Supabase Auth user/session: verified TOTP factor count, email applicability/verification, current AAL assurance level, last successful sign-in timestamp, and account creation timestamp. No access token, refresh token, IP address, geolocation, or secret is exposed to the UI.
- Unknown or unavailable MFA state remains unknown and is excluded from the checked-control denominator; email-less username accounts show email as not applicable. No active-device count, threat events, login-location history, password strength score, or recovery-code inventory is fabricated because those data sources are not exposed to this client.
- Existing MFA enrollment/removal, password, recovery-code, email-change, session-revocation and export handlers are preserved. No Supabase schema, Edge Function, RLS, Auth configuration, main branch, production deployment or unrelated account tab was changed.
- Cache keys updated to `20270101-security-telemetry-1` for the account redesign JS and AAA CSS.
- Source-level checks passed after follow-up cleanup; the Node test runner and real-browser screenshot QA were not run. Cloudflare preview deployment remains unverified.


## 2027-01-01 — Ochre ID Security dashboard visual redesign
- User approved adapting the Security tab to the visual language of the Behance Trellix AI-Powered Network Security Dashboard reference.
- Reworked only the Security dashboard presentation: deep navy operations-console palette, blue/cyan telemetry accents, command header, verified-control coverage gauge, authentication signal matrix, and responsive readout layout.
- The coverage ring is bound to the existing verified baseline-control ratio; it does not introduce a new security score. Existing real Supabase Auth values (MFA/TOTP, email applicability/verification, AAL assurance, last sign-in, account creation) remain the only dashboard data sources.
- No synthetic network traffic, threat alerts, IP/geolocation, device inventory, attack map, or login-failure metrics were added. Existing security actions and handlers are preserved.
- Modified only `site/account/index.html`, `site/assets/ochre-id-redesign.js`, `site/assets/ochre-id-aaa.css`, and the Security regression test, plus this memory file. No Auth/backend/Supabase schema, other account tab, main branch, or production deployment changes.
- Cache keys updated to `20270101-trellix-security-1` for the redesigned JS and CSS. Source-level checks are included in `tests/ochre-id-handoff-layout.test.mjs`. Browser screenshot QA and Cloudflare preview deployment are still pending until deployment/browser verification is available.


## 2027-01-01 — Ochre ID Security AAA refinement
- User requested a deeper visual and structural refinement and explicitly rejected the previous blue palette.
- Replaced the blue/cyan Trellix treatment with Ochre Foundry's graphite, warm stone, aged-brass and restrained sage/rust status palette; added a coordinated light-theme treatment.
- Removed the decorative circular gauge in favor of a clear numerical control-coverage readout and accessible horizontal progress indicator. Added per-signal state semantics for MFA, email applicability/verification, and AAL assurance.
- Corrected the overall status classification: when MFA telemetry cannot be read, the dashboard now reports partial visibility rather than implying all security controls are clear. Added accessible progress value text.
- Reworked the signal matrix and the existing MFA, recovery-code, password, email-change and session controls into a consistent sharp-edged, rule-based hierarchy. Existing Auth operations and data sources remain unchanged.
- Updated cache keys to `20270101-security-aaa-2`. Regression assertions cover the Ochre palette, removal of the gauge, partial-visibility semantics, accessible progress text, responsive layout, reduced motion and removal of the former telemetry accent bars, and left-aligned non-glowing state indicators.
- Only `site/account/index.html`, `site/assets/ochre-id-redesign.js`, `site/assets/ochre-id-aaa.css`, `tests/ochre-id-handoff-layout.test.mjs` and this memory file were changed. No backend/Auth/Supabase schema, other account tabs, main branch or production deployment was changed. Browser screenshot QA, Node test execution and Cloudflare preview deployment remain pending verification.


## 2027-01-01 — Ochre ID Security brand-alignment and visual polish
- User said the Security dashboard palette still did not match the Ochre Foundry website and asked for a deeper visual-quality pass. Re-read the latest feature-branch history, SITE_MEMORY.md, Security markup/telemetry, and shared account/global design tokens before editing.
- Corrected the Security surface to use the account site's actual identity values: charcoal #090a0b, warm paper #eeeae2, muted text #aaa49a, copper #b86b35, amber #d98a4e, and the existing warm divider treatment. Removed the olive/green/brass-heavy palette that had drifted from the current site.
- Rebuilt the dashboard as a restrained editorial security workspace: open divider-led composition, typography-first command heading, compact live status marker, real control-coverage indicator, and a five-signal matrix without decorative cards, neon, glow, or grid wallpaper. Existing truthful Supabase Auth telemetry and security actions remain unchanged.
- Harmonized the existing password, MFA, recovery-code, email and session-control surfaces with the same copper/paper/charcoal system. Added a coordinated light-theme palette and refined narrow-screen stacking, focus-visible states, and reduced-motion handling.
- Updated only the Security CSS asset, its cache key, Security regression assertions, and this memory file. No Auth handlers, Supabase, backend, other account tabs, main branch, production or deployment workflow were changed.
- Browser screenshot QA, Node test execution and Cloudflare preview deployment remain unverified; no deployment or Actions workflow was started.

- Final palette check: aligned the dashboard's central charcoal stop directly to the shared site background token (#090a0b); the stylesheet cache key remains 20270101-security-aaa-3 for this unreleased revision.


## 2027-01-01 — Ochre ID Security tab full rebuild
- User supplied a three-part specification and explicitly limited the work to the Security tab; no other account tab, main branch, or production deployment was in scope.
- Created isolated branch `feat/ochre-id-security-redesign-20270101` from `feat/ochre-id-profile-aaa`.
- Rebuilt only the Security presentation in `site/account/index.html`, `site/assets/ochre-id-redesign.js`, and `site/assets/ochre-id-aaa.css`; added focused regression coverage in `tests/ochre-id-security-redesign.test.mjs` and updated the prior Security contracts in `tests/ochre-id-handoff-layout.test.mjs`.
- Applied the supplied palette: #101014 background, #18181C surface, #D9A441 accent, #EDEDEF text, #96969E muted text, #35B350 active state, and #F85149 destructive state. Layout uses 20px side gutters, a 150px score ring, 6px breakdown bars, thin row dividers, pill actions, and the existing fixed mobile tab navigation.
- The dashboard uses only the existing authenticated Supabase Auth telemetry: TOTP MFA availability/enrollment, email applicability/verification, current AAL assurance, last successful sign-in, and current authenticated device. The displayed score remains unavailable until all four requested score dimensions are measurable; password strength and per-account recovery-code inventory are not exposed by the current client data source.
- Recovery-code status is shown as “Altyapı hazır” rather than “Aktif” because the account-specific remaining/active-code state cannot currently be verified. MFA is dynamic; password-policy and server-side breach screening are shown as active capabilities; email state reflects the actual account.
- The 14-day login chart, device distribution, and alert summary remain hidden because no reliable event-history/device/alert feed is exposed. Failed-login, blocked-attempt, password-age, and last-breach-scan values remain dashes. The activity list uses only the real last successful sign-in timestamp. The current browser session is shown as the one known active session; the existing sign-out-others action is retained.
- Steam and Google Play are labeled Planned. Account freeze/delete are displayed as planned and non-operational; no destructive handlers were invented. Existing MFA, recovery, password, email and session handlers are reused.
- No Auth handler, Supabase schema/data, Edge Function, Profile, Games, Friends, Cloud, Store, account shell, `main`, or production deployment was modified. GitHub Actions were not started.
- Regression tests were authored/updated but the full Node test runner and real-browser screenshot QA have not yet been executed. Cloudflare Pages preview deployment and preview URL remain unverified.


## 2027-01-01 — Ochre ID Security statistics panels
- User supplied the final four-part specification for the Security statistics layout and authorized implementation on the existing isolated preview branch only.
- Reordered the dashboard panels to: heading/status, score ring, three summary values, score breakdown, login activity, protection coverage, device distribution, small metrics, alert summary, account protection, sessions, recent activity, connected accounts, and danger zone.
- Refined unboxed panel spacing and typography; added the five-row protection checklist driven by the existing authenticated telemetry and known server-side password/breach policy capabilities. Unknown states remain muted rather than being marked active.
- Login-history chart, device distribution and alert summary remain hidden unless trustworthy event feeds are provided. Password age, breach scan time, failed-login and blocked-attempt values remain em dashes because those metrics are not available from current Auth telemetry. No synthetic counts or chart bars are generated.
- Updated asset cache versions and regression assertions. No other account tab, Supabase/Auth backend, main branch, production site or deployment configuration was changed. Preview deployment and screenshot QA remain pending after commit.

- Follow-up layout correction: the protection coverage panel now leads with a large `active/5` readout and a 13px explanation, followed by the five-state checklist; removed the extra progress track because it was not part of the requested composition.


## 2027-01-01 — Security statistics empty states
- User reported that login activity, device distribution, and alert summary panels were absent. Root cause: each section was marked hidden and a legacy CSS rule also hid the login chart and device track.
- Kept all three requested panels visible with explicit no-data messages. Login chart shows neutral baseline placeholders, device distribution shows unknown (—) shares, and the three alert rows show unknown (—) counts. No telemetry values are fabricated.
- Removed hidden flags, overrode legacy display:none rules, and bumped asset versions. Only the Security tab, its regression test, and this memory file were changed on the isolated preview branch.


## 2027-01-01 — Ochre ID Security dashboard expansion
- User requested a consolidated high-quality improvement pass on the Security tab, informed by current account-security UI patterns. Reviewed security overview, MFA, backup methods, sign-in alert, recovery and responsive account settings patterns from public design references.
- Added a live protection-posture indicator. Its state is derived only from currently verifiable Auth telemetry (MFA availability/enrollment, email applicability/verification and assurance level); it no longer always claims the account is protected.
- Added an editorial recommended-next-step section with a contextual action: set up MFA, review email verification, or review recovery options. Actions reuse existing handlers and do not invent new backend capabilities.
- Renamed the session summary metric to Bilinen Oturum to clarify that the current client can verify this session, not enumerate all account sessions.
- Repaired malformed literal backslash-n sequences in the Security regression test and replaced stale hidden-chart expectations in the handoff test. Added assertions for dynamic posture, next-step controls, visible empty states and responsive presentation.
- Refreshed Security asset cache keys to 20270101-security-redesign-6.
- Scope remains limited to the Ochre ID Security presentation, related tests and this memory file on feat/ochre-id-security-redesign-20270101. No other account tabs, Supabase/Auth backend, main, production deployment or deployment settings were changed.
- Verification status: source-level changes committed. Node test execution and live screenshot QA still need to be confirmed on the latest preview before calling the pass complete.

- Accessibility follow-up: live posture and recommended-next-step changes are exposed through polite status announcements. The AAL1 recommendation now opens recovery options instead of focusing a potentially destructive MFA removal control when MFA is already enabled.
- Local verification: regression test file passed `node --check`; GitHub source checks confirmed the three empty-state panels remain visible, the stale hidden-panel/cache assertions are removed, and the dynamic posture/action/CSS hooks are present. Full Node test execution and authenticated in-browser screenshot QA remain unverified.


## 2027-01-01 — Ochre ID Oyunlar sekmesi yeniden tasarımı
- Kullanıcının dört parçalı spesifikasyonu doğrultusunda yalnızca Oyunlar sekmesi yeniden düzenlendi: 22px başlık ve oyun sayısı hapı, tam genişlik 44px arama hapı, dört gerçek veri metriği, 16:9 son oynanan alanı, iki sütun 4:3 kütüphane, tek sütun başarım satırları ve kompakt oyun geçmişi.
- Palet: #101014 zemin, #18181C yüzey, #D9A441 vurgu, #EDEDEF metin, #96969E ikincil metin. Kutu/kart çerçeveleri kaldırıldı; yalnızca ince satır ayraçları kullanıldı. Tüm tipografi 22px üst sınırına uyuyor.
- Oyun sayısı, toplam süre ve kazanılmış başarım sayısı mevcut katalog/istatistik verilerinden alınır; veri yoksa çizgi gösterilir. Son oynanan alanı yalnızca gerçek oturum varsa oluşturulur. Katalogda kapak görseli alanı bulunmadığından uydurma oyun resmi eklenmedi; oranı koruyan düşük kontrastlı tema yüzeyi kullanıldı.
- Başarımlar ve geçmiş Oyunlar sekmesi içinde sunulur. Güvenlik, Profil, Arkadaşlar, Bulut, Mağaza ve diğer hesap sekmelerinin içerik/işlevlerine dokunulmadı.
- Değişiklikler feat/ochre-id-games-redesign-20270101 dalında tutulur; main'e commit/merge ve production deploy yapılmaz. Preview ve görsel QA doğrulaması bekleniyor.

## 2027-01-01 — Oyunlar sekmesi üst üste binme düzeltmesi
- Kullanıcı, Oyunlar sekmesinde yeni arayüzün eski içerikle üst üste geldiğini bildirdi. Kök neden kaynakta doğrulandı: çalışma alanı oluşturucusu ayrı `purchases-section` bölümünü de Oyunlar paneline taşıyordu; ayrıca dinamik panel başlığı ile sekme içi 22px başlık aynı anda görünüyordu.
- Eski satın alınan oyunlar/lisans bölümünün HTML'i ve bu bölümü Oyunlar paneline taşıyan JS bağlantısı kaldırıldı. Oyunlar panelindeki otomatik tekrar başlık kaldırıldı; erişilebilir panel etiketi tek 22px başlığa bağlandı.
- Kütüphane için statik ve dinamik Kokvara Oath yedeği eklendi (PC · Android, Geliştirme Aşamasında); katalog sorgusu boş veya hatalı olduğunda da oyun kartı kalır. Lisans sorgusu artık oyun kütüphanesinin yüklenmesini engellemez.
- Başarımlar kataloğu yüklenmediğinde dört kilitli yer tutucu satır ve `0/4` gösterilir. Gerçek katalog satırları geldiyse ilk dört kayıt kullanılır; kazanım sayısı doğrulanmış veriye bağlıdır.
- Yalnızca Oyunlar sekmesinin HTML/JS/CSS'i, oyun kataloğu görüntüleme akışı ve bu sekmenin regresyon testi değiştirildi. Diğer sekmelerin içerikleri/işlevleri, `main`, production ve backend şeması değiştirilmedi.
- Kaynak düzeyi doğrulama: 11/11 hedef kontrol geçti. Gerçek Node test çalıştırması ve tarayıcı ekran görüntüsü QA henüz doğrulanmadı; Cloudflare preview'ın son commit için tamamlanması bekleniyor.
- Başarım yer tutucusu, katalog hiç gelmediğinde veya 1–3 gerçek kayıt geldiğinde toplamı dört satıra tamamlar; katalogdan en fazla dört gerçek başarım gösterilir. Kilitli durum metni “Kilitli”, kazanılmış durum işareti yeşil tik olarak sadeleştirildi.
## 2027-01-01 — Hesap sayfası DOM bütünlüğü düzeltmesi
- Oyunlar sekmesi değişikliğinden sonra hesap açılışında bildirilen sorun üzerine önceki çalışan güvenlik tabanıyla karşılaştırma yapıldı. Oyunlar HTML'inde `activity-list` kimliğinin iki kez kullanıldığı ve gizli eski `achievements-section` / `history-section` sarmalayıcılarının yeni Oyunlar içeriğiyle birlikte tutulduğu doğrulandı.
- Başarım ve geçmiş listeleri tekil kimliklerle doğrudan Oyunlar sekmesinde tutulacak şekilde DOM sadeleştirildi. Eski gizli sarmalayıcılar kaldırıldı; Oyunlar düzenleyicisi bu listeleri artık yalnızca `games` paneli içinde arıyor ve DOM'da tekrar taşımıyor.
- Auth istemcisi, oturum okuma, `showSignedOut` ve `finishAccountLoading` akışlarına dokunulmadı. Diğer sekme içerikleri, Supabase şeması, `main` ve production değiştirilmedi.
- Regresyon testi eklendi: hesap HTML'indeki tüm ID'lerin benzersiz olması, eski gizli sarmalayıcıların bulunmaması ve tekil oyun geçmişi/başarım listeleri. Kaynak denetimleri ve iki JavaScript dosyasının parse kontrolü geçti. Gerçek tarayıcı oturumuyla giriş/hesap açılış testi bu ortamda henüz yapılamadı.

## 2027-01-01 — Ochre ID hesap açılış donması için başlangıç güvenliği
- Kullanıcı, ana sayfadan Hesap'a geçince hesap yükleme iskeletinin kalıcı kaldığını bildirdi. İncelemede `ochre-id.js` dosyasının ilk satırlarında doğrudan `window.supabase.createClient(...)` çağrısı yaptığı ve bu çağrıdan önce Supabase globalinin mevcut olduğunu doğrulamadığı; bu başlangıç hatasında `finishAccountLoading()` akışına hiç ulaşılamadığı doğrulandı.
- Supabase CDN etiketi `defer` ile yükleniyordu. Script parser-blocking hâle getirildi; böylece sonraki module script çalışmadan önce Supabase UMD istemcisinin yüklenmesi beklenir.
- İstemci globali yine de mevcut değilse hesap başlatması artık güvenli biçimde durur: kullanıcıya bağlantı/yenileme mesajı gösterilir, yükleme iskeleti kaldırılır ve `aria-busy` sıfırlanır. Böylece CDN yükleme hatası sonsuz skeleton olarak görünmez.
- Bu davranış için regresyon testi eklendi. Kaynak değişiklikleri yalnızca `feat/ochre-id-games-redesign-20270101` dalında yapıldı; `main`, production, Supabase şeması ve diğer sayfalar değiştirilmedi.
- Tarayıcıda gerçek CDN yükleme/oturum testi ve ekran görüntüsü QA henüz doğrulanmadı; preview deploy ve test çalıştırması sonucu bekleniyor.

## 2027-01-01 — Hesap açılış donması için ikinci düzeltme
- Kullanıcı, ilk Supabase yükleme sırası düzeltmesine rağmen Hesap ekranının açılmadığını bildirdi. Önceki düzeltmenin gerçek cihaz/tarayıcı doğrulaması yapılmadan yeterli kabul edilmesi hataydı.
- İkinci incelemede hesap açılışının `getSession()` ve oturum varsa `loadPassport()` içindeki Supabase ağ/oturum işlemlerini beklediği görüldü. Bu işlemler yanıt vermediğinde ilk yükleme iskeleti sonsuza kadar kalabiliyordu; ayrıca modül import/başlangıç hatasında JavaScript içindeki temizleme fonksiyonu hiç çalışmayabilirdi.
- Supabase istemcisinin özel `global.fetch` uygulamasına 12 saniyelik abort sınırı eklendi. HTML tarafına, modül başlatması başarısız olsa dahi çalışacak 12 saniyelik bağımsız açılış koruması eklendi; bu koruma skeleton'ı kaldırır, `aria-busy` durumunu temizler ve kullanıcıya hata/yenileme bilgisi verir.
- Hesap yükleme koruması için regresyon testi eklendi. Değişiklikler yalnızca `feat/ochre-id-games-redesign-20270101` dalında; `main` ve production değiştirilmedi.
- Bu ikinci düzeltme için Cloudflare Preview ve gerçek Android tarayıcı testi bekleniyor. Ekran görüntüsü veya gerçek cihaz doğrulaması yapılmadan sorunun çözüldüğü iddia edilmeyecek.

- Ek önbellek incelemesinde `ochre-id.js` içeriği değişmesine rağmen HTML script URL'sindeki `v=20261231-profile-fix-2` parametresinin aynı kaldığı doğrulandı. Mobil tarayıcının eski modülü kullanma olasılığını kaldırmak için URL `v=20270101-account-boot-3` olarak yenilendi; buna yönelik regresyon kontrolü eklendi.

## 2027-01-01 — Hesap açılışında parser-blocking CDN kök neden düzeltmesi
- Kullanıcı, ikinci düzeltmeye rağmen hesap ekranının hâlâ açılmadığını doğruladı. Önceki sürümde Supabase CDN etiketi parser-blocking olarak `<head>` içinde çalışıyordu. Üçüncü taraf CDN yanıt vermediğinde HTML ayrıştırıcısı bu etikette bekliyor; böylece sayfanın geri kalanı ve en alttaki 12 saniyelik bağımsız watchdog henüz parse edilmediği için hiç kaydolamıyordu. Bu, önceki bağımsız watchdog varsayımını geçersiz kılan somut başlangıç zinciri hatasıdır.
- Supabase CDN etiketi HTML'den kaldırıldı. `ochre-id.js` artık async IIFE içinde Supabase UMD dosyasını dinamik olarak yükler; `async` script için 10 saniyelik sınır, `onerror` ve global API doğrulaması vardır. CDN başarısızsa kullanıcıya açık hata gösterilir ve skeleton temizlenir.
- Aynı-origin `shared-layout.js` etiketi `defer` yapıldı; hesap belgesi ortak script yüklenirken parse işlemini durdurmaz. Modül URL önbellek anahtarı `20270101-account-boot-4` olarak yenilendi.
- Bu kök neden için regresyon testi eklendi: parser-blocking Supabase etiketi olmaması, shared-layout defer, async IIFE, async CDN loader ve timeout/error yolları.
- Değişiklikler yalnızca mevcut PR dalında; `main`, production ve Supabase backend değiştirilmedi. Node testleri ve gerçek Android tarayıcı doğrulaması henüz çalıştırılmadı; preview deploy sonucu bekleniyor.
## 2027-01-01 — Asenkron hesap başlangıcı için CI ve preview durumu
- Yeni başlangıç regresyon kontrolleri eklendi ve eski testin parser-blocking Supabase etiketi beklentisi kaldırılarak async loader davranışıyla eşitlendi. Ayrıca gerçek Chrome QA akışına `of-account-ready`, skeleton görünürlüğü ve `aria-busy` terminal durumunu doğrulayan kontrol eklendi.
- GitHub Actions workflow'u bu dalda çalışacak şekilde genişletildi; odaklı startup testleri, tam test paketi ve tam paket başarısız olsa da çalışan headless browser QA adımı ayrıldı.
- Cloudflare Pages Preview, `1b247b6` commit'i için başarılı dağıtım bildirdi: `https://2078c872.ochre-foundry.pages.dev/account/`. `main` ve production deploy hedefi değiştirilmedi.
- `53153399442` numaralı CI çalışmasında tam Node paketi 26 mevcut/eskimiş UI regresyon assertion'ı nedeniyle başarısız oldu; yeni async startup testinde hata kaydı yok. Browser QA adımı henüz tamamlanmadı; bu nedenle gerçek Chrome doğrulaması ve çözümün cihazda kesinliği beklemede.
## 2027-01-01 — Önceki hesap açılış değişikliklerinin geri alınması
- Kullanıcı, asenkron Supabase loader ve watchdog değişikliklerinden sonra hesabın hâlâ açılmadığını bildirdi. Bu değişiklikler kök nedeni kanıtlamadı ve yükleme davranışını daha karmaşık hâle getirdi.
- Yalnızca bu oturumda eklenen hesap başlangıç değişiklikleri geri alındı: `ochre-id.js` güvenlik tabanındaki sürüme döndürüldü; Supabase UMD tekrar `defer` ile yükleniyor; shared-layout script'i önceki sırasına döndü; bağımsız watchdog kaldırıldı. HTML'deki Oyunlar tasarımı ve diğer sekme içerikleri korunuyor.
- Bu geri alma, sorunun çözüldüğü anlamına gelmez. Önizleme ve gerçek tarayıcı doğrulaması bekleniyor. `main` ve production değiştirilmedi.

## 2027-01-01 — Ochre ID hesap ekranı sonsuz yükleme düzeltmesi
- Kullanıcının mobil ekran görüntüsündeki kalıcı iskeletin iki somut kırılma noktası bulundu: Supabase CDN globali yoksa createClient() en üst seviyede istisna fırlatıp başlangıç akışını kesiyordu; oturum/Passport yüklemesindeki ağ çağrıları için toplam süre sınırı yoktu, dolayısıyla yanıtı bekleyen bir istek finishAccountLoading() çağrısına ulaşılmasını engelleyebiliyordu.
- Oyunlar tasarımının kaldırdığı #licenses-list düğümüne eski renderEntitlements() fonksiyonu hâlâ erişiyordu; oturumlu hesapta null üzerinde replaceChildren() çalıştırma riski vardı. Renderer artık düğüm yoksa güvenli biçimde çıkar.
- Supabase globali yoksa görünür hata mesajı gösterilip iskelet kaldırılıyor. getSession için 10 saniye, Passport veri yüklemesinin tamamı için 18 saniye sınırı eklendi; zaman aşımında görünür hata ve terminal loading durumu üretiliyor.
- Eski async-loader/watchdog test beklentileri kaldırıldı; mevcut CDN defer düzenine ve yeni hata/timeout davranışına göre regresyon testi eklendi.
- Değişiklikler yalnızca feat/ochre-id-games-redesign-20270101 dalında. main ve production'a dokunulmadı. Cloudflare Preview ve gerçek cihaz doğrulaması bekleniyor.

- Ek kontrol sırasında başlangıç timeout catch bloğunda hata parametresinin eksik bırakıldığı tespit edilip düzeltildi; regresyon testi catch parametresini de doğruluyor. Son kod commit'i be97abe öncesinde f7007f8.

- Mobilde ilk düzeltme görünmedi. Sebep: `site/account/index.html`, güncellenen `ochre-id.js` için eski `?v=20270101-account-rollback-1` URL'sini kullanmaya devam ediyordu. Böylece istemci/CDN önbelleği eski JS'i sunabiliyordu. URL `?v=20270101-account-boot-5` olarak değiştirildi; bu cache-bust değişikliği `2669e7f` commit'inde. Yeni Cloudflare Preview dağıtımı ve cihaz doğrulaması bekleniyor.


## 2027-01-01 — Hesap ekranının CDN beklemesi nedeniyle açılmaması
- Mevcut HTML başlangıç sırası incelendi. Supabase UMD CDN dosyası `defer` ile yükleniyordu; bu harici ertelenmiş script, aynı belgede arkasından gelen ES module hesap başlangıçlarının çalışmasını CDN yanıt verene kadar geciktirebiliyordu. CDN erişimi takıldığında `ochre-id.js` ve tasarım modülü çalışmıyor, dolayısıyla `#of-account-skeleton` temizlenmiyordu. Önceki getSession/Passport timeout düzeltmeleri bu aşamaya ulaşamadığı için etkisiz kaldı.
- Supabase CDN etiketi HTML'den çıkarıldı. Ochre ID modülü artık async IIFE içinden UMD dosyasını asenkron yükler; 10 saniyelik CDN timeout/error yolu var. Supabase istemci fetch istekleri için 12 saniyelik abort sınırı eklendi. Beklenmeyen modül başlangıç hatasında skeleton temizlenip görünür hata yazılır.
- Script cache anahtarı `20270101-account-boot-6` olarak yenilendi. Regresyon testi statik/defer CDN etiketinin olmadığını ve dinamik async yükleyiciyi doğrular.
- Değişiklikler yalnızca `feat/ochre-id-games-redesign-20270101` dalında; `main` ve production değiştirilmedi. Preview ve gerçek cihaz doğrulaması bekleniyor.

- Uygulama sonrası kaynak doğrulaması, async loader eklenirken IIFE açılışının senkron kaldığını gösterdi; bu `await` kullanımını sözdizimi hatasına dönüştürüyordu. IIFE `(async () => {` olarak düzeltildi ve başlangıç regresyon testine async IIFE assertion eklendi. Düzeltme commit'i `7ab1371`.


## 2027-01-01 — Cloudflare Pages redirect yapılandırması
- Kullanıcının paylaştığı deploy logunda `site/_redirects` dosyasındaki 21 kuralın tamamının `301!` durum kodu nedeniyle reddedildiği görüldü. Cloudflare Pages yalnızca `200, 301, 302, 303, 307, 308` kodlarını kabul eder; sondaki `!` geçersizdir.
- `site/_redirects` içindeki tüm `301!` ifadeleri `301` olarak düzeltildi. Değişiklik commit'i `a42eba1`. Bu hata redirect kurallarını geçersiz kılıyordu; tek başına Ochre ID sonsuz yükleme sorununun kaynağı olduğu kanıtlanmış değildir.
- Yalnızca `feat/ochre-id-games-redesign-20270101` dalı değişti. `main` ve production'a dokunulmadı. Yeni Preview deploy sonucu bekleniyor.


## 2027-01-01 — Hesap başlangıcı için modülden bağımsız kurtarma ve CI hedefi
- Hesap açılışındaki JS modülü yüklenemediğinde/parse-import aşamasında hata verdiğinde modül içindeki temizleme kodu çalışamayabilir. HTML başlığına, modül başlangıcından bağımsız 30 saniyelik bir son-kurtarma yolu eklendi; normal açılışta `ochre-account-ready` olayı bunu etkisiz bırakır. Süre aşılırsa sonsuz iskelet kaldırılır ve kullanıcıya yenileme mesajı gösterilir.
- Hesap HTML'i cache anahtarı `20270101-account-boot-7` olarak yenilendi. Bu yol için regresyon testi eklendi.
- PR #29'un gerçek hedef dalı `feat/ochre-id-security-redesign-20270101` workflow pull_request filtresine eklendi; böylece PR testleri hedef dalında tetiklenebilir.
- Bu değişiklikler hesap ekranının açılışını korur ve hatayı görünür kılar; tek başına gerçek cihazda hesabın tüm işlevlerinin çalıştığını kanıtlamaz. Preview, Node tam test paketi ve browser QA sonuçları bekleniyor. `main` ve production değiştirilmedi.


## 2027-01-01 — Hesap ekranında JavaScript beklenmeden ilk görünüm
- Kullanıcı, Hesap rotasında yükleme iskeletinin hâlâ ekranı kapattığını bildirdi. Kaynakta iskeletin `.account-layout` üzerinde `position:absolute; z-index:30; inset:0` ile tüm hesap formunun üstüne yerleştiği ve yalnızca JavaScript başlangıcı tamamlandığında gizlendiği doğrulandı.
- Bu yaklaşım, modül importu/CDN/oturum başlangıcı geciktiğinde kullanıcıya gerçek giriş formunu göstermeyerek sayfayı donmuş gibi gösteriyordu. İlk HTML artık `#of-account-skeleton` öğesini `hidden` başlatır ve `.account-layout` için `aria-busy="false"` kullanır; giriş formu JS ve ağ işlemlerinden bağımsız ilk boyamada görünür. Supabase oturum kontrolü arka planda sürer; oturum varsa Passport görünümüne geçiş mevcut kodda yapılır.
- JS önbellek anahtarı `20270101-account-boot-8` olarak yenilendi. Bu davranış için test eklendi: ilk HTML'de iskelet gizli, giriş paneli görünür ve ana bölge meşgul değil.
- Bu değişiklik, ilk görünümdeki sonsuz iskelet örtüsünü kaldırır; kimlik doğrulama servisinin kendisinin çalıştığını kanıtlamaz. Yeni CI ve Preview sonucu bekleniyor. `main` ve production değiştirilmedi.

- Browser QA güncellendi: harici CDN'nin `load` olayını geciktirmesi testin kendisini sonsuza kadar bekletmesin diye ilk doğrulama `DOMContentLoaded` aşamasına taşındı. Gerçek ilk görünümde skeleton gizliliği, auth panelinin görünürlüğü ve `aria-busy=false` kontrol ediliyor; ardından mevcut hesap modülü/tab testleri devam ediyor.

- CI test altyapısında `tests/ochre-id-security-redesign.test.mjs` dosyasındaki `security-protected-pill` seçici regex'inin çift kaçış nedeniyle Node tarafından parse edilemediği düzeltildi. Bu, uygulama kodu hatası değil test dosyasının sözdizimi hatasıydı. Tam test paketindeki eski homepage beklentileri ayrıca başarısız durumda; bu hesap ilk görünüm düzeltmesinden bağımsızdır.


## 2027-01-01 — Chrome yükleme göstergesi ve mobil kaydırma kilidi
- Hesap modülünün Supabase UMD CDN dosyasını belge `load` olayı gerçekleşmeden dinamik eklediği doğrulandı. Dinamik harici script yüklemesi, CDN yavaş/yanıtsız olduğunda Chrome'un belge yükleniyor göstergesini açık tutabiliyordu. `loadSupabaseApi()` artık önce `document.readyState === "complete"` olmasını veya `window.load` olayını bekliyor; Supabase CDN isteği belge yükleme göstergesinden ayrıldı. Hesap formu ilk görünümde zaten açık kalıyor.
- Ortak `shared-layout.js` içine `pageshow` sırasında menü/ayar panelinin gerçek açık durumuyla body scroll kilitlerini uzlaştıran kurtarma eklendi. Menü kapalıysa `of-menu-open` kaldırılır; ayarlar kapalıysa `of-settings-open` ve eski inline `position:fixed/top/left/right/width` stilleri temizlenir. Açık panelin kilidi korunur.
- Hesap HTML'inde JS ve ortak layout cache anahtarları yenilendi. Node regresyon testleri CDN yüklemesinin `window.load` sonrasına bırakıldığını ve scroll-lock uzlaştırmasını doğruluyor; Chromium QA mobil viewportta body'nin fixed olmamasını ve kapalı menü/ayar kilitlerinin bulunmamasını kontrol ediyor.
- Bu commitler özellik dalında. CI ve Cloudflare Preview sonucu bekleniyor; gerçek telefonda kullanıcı doğrulaması henüz yapılmadı. `main` ve production değiştirilmedi.


## 2027-01-01 — Ochre ID profilinde ana iş parçacığı kilitlenmesi
- Kullanıcının hesap açıldıktan kısa süre sonra etkileşimin tamamen donduğu ve Chrome yükleme göstergesinin durduğu bildirimi üzerine oyun listesi render akışı incelendi. `ochre-id-redesign.js` içinde `MutationObserver`, `#games-list` alt ağacını (`subtree:true`) izlerken aynı callback `syncGamesView()` çağırıyor; bu fonksiyon da her tetiklemede kart içindeki `.id-game-meta` ve `.game-state` metin düğümlerini yeniden yazıyordu. Gözlemcinin kendi DOM değişiklikleri yeniden tetiklenerek sürekli microtask döngüsü ve ana iş parçacığı kilitlenmesi oluşturabiliyordu.
- Oyun listesi gözlemcisi artık yalnızca `#games-list` doğrudan çocuk değişikliklerini izliyor (`{childList:true}`, `subtree` yok). Meta ve durum metni yazımları da değer değiştiğinde yapılıyor. Böylece kart içi düzenlemeler gözlemciyi yeniden tetiklemiyor; oyun kartı ekleme/silme hâlâ yakalanıyor.
- Regresyon testi eklendi: oyun listesi gözlemcisinin `subtree:true` kullanmadığını ve doğrudan çocukları izlediğini doğruluyor. Hesap HTML'inde redesign JS cache anahtarı `20270101-games-redesign-3` yapıldı.
- Kod değişiklikleri özellik dalında. CI ve Cloudflare Preview doğrulaması bekleniyor; gerçek cihazda henüz doğrulanmadı. `main` ve production değiştirilmedi.


## 2027-01-01 — Ochre ID profile initialization regression
- GitHub Actions browser QA reproduced the signed-in profile failure: `ochre-id-redesign.js` referenced an undeclared `achievements` identifier before the dynamic profile shell and mobile tab bar could finish initializing.
- The same redesign replaced the identity header children without reattaching the player ID row, while `ochre-id.js` assumed the copy-ID button remained present and threw during startup.
- Fixed the achievement source to query `#achievements-list` from the existing Games panel, bound activity to the already-resolved `activityList` node, and reattached the player ID/copy control to the profile identity header.
- Made the copy-ID event binding null-safe, refreshed the redesign script cache key, and added regression assertions for these profile initialization dependencies.
- The fixes are isolated to `feat/ochre-id-games-redesign-20270101`. CI/browser QA must pass before this is considered complete; no production deployment or main-branch change is authorized.


- Follow-up CI browser reproduction confirmed two independent startup blockers: an undeclared achievements reference in the profile showcase and the core script's unguarded #copy-player-id listener after the redesign detached that node. Both are corrected, and the player-ID row is restored to the rebuilt identity header.
- Browser QA after the correction reports active: profile, a rendered avatar SVG, and BROWSER_ERRORS=[]. The browser test then exposed stale metric selectors in QA; they were aligned to the current profile DOM. Profile showcase metrics now display a dash unless the source explicitly marks its data as available.
- Mobile bottom-navigation assertions remain in the browser QA sequence and must complete successfully before the fix is considered fully verified. Full legacy repository test suite still reports unrelated selector/markup failures; do not describe the entire suite as passing.

- Browser QA was updated to target the current profile metric DOM. Added stable IDs for the Games/Achievements/Playtime values so QA and future integrations do not depend on fragile nth-child selectors. The account HTML cache key was bumped again. Latest visual/mobile QA is still pending.

- Browser QA additionally needed to wait for the real account-startup completion event before forcing its signed-in fixture; otherwise the asynchronous signed-out initialization could overwrite the test state and make the profile panel appear hidden. The QA fixture now waits for of-account-ready before simulating an authenticated session.

- The browser QA fixture now waits for auth initialization, and its profile-stat selectors were aligned with the actual dynamically generated profile markup. Latest run confirmed profile active, avatar SVG rendered, player ID row retained, unavailable stats shown as em dashes, and zero browser runtime errors; the next assertion exposed one remaining stale selector for the profile statistics container.

- Corrected one more browser QA fixture selector: the profile statistics wrapper is a class, not an ID. The application-side profile initialization remains error-free in Chromium; final desktop/mobile tab checks are pending.

- Chromium QA progressed through desktop profile startup with no JS errors and then found an obsolete country-summary selector in the test fixture. It now targets the actual #id-profile-country node; the mobile bottom-nav interaction pass remains pending.

- Chromium QA passed profile startup, player-ID/avatar presence, metric fallback and zero-runtime-error checks; the remaining failure was a redundant country-reset fixture step whose selector became unavailable after the test's confirmation transition. Removed that unnecessary second reset so the browser suite can proceed to the mobile navigation assertions.

- Chromium screenshot inspection found a second visible regression: an older 430px max-width rule on the tab content and tab panel overrode the later 1040px AAA profile width, squeezing the desktop profile into a narrow column. Added a desktop-only final override to restore full-width content and the 1040px profile canvas, with a regression test and refreshed CSS cache key. The QA country summary selector was also corrected to its class.

- Chromium desktop screenshot confirmed the tab navigation and profile content render; all five desktop tabs activate correctly. It also exposed that the profile country summary node was dropped when the identity row was rebuilt. The country node is now retained alongside the name and username, with a regression test and refreshed JS cache key. The 1040px desktop width override is in place; mobile bottom navigation still needs a successful end-to-end pass.

- The profile country summary intentionally displays a flag glyph rather than a textual country name. Browser QA now asserts that the selected country updates the flag instead of expecting the literal label Türkiye.

- The browser QA's old display-name test expected a confirmation bar on every keystroke, but the current profile design edits names inside a dedicated profile editor form. Replaced that stale assertion with direct open/close verification of the profile editor; this is test-fixture alignment, not an application behavior change.

- Chromium QA passed all five desktop tab switches and country-flag update; the profile editor test initially queried its CSS class as an ID. The fixture now targets .id-profile-edit-button. The screenshot confirmed the former narrow desktop profile; the new CSS width override is included in the next browser run.

- The profile editor is created with the class id-profile-edit-modal, not an HTML id. Browser QA now queries that class for open/close state; no application change was needed for this fixture mismatch.

- Chromium screenshot after the desktop width correction confirms the profile now spans the intended wide canvas, with banner/identity, progression, three stats, and two-column achievements/featured-game layout. Desktop tab QA passes all five tabs; the mobile bottom-nav checks also progressed through every tab before a stale Games recent-shelf selector stopped the test. The selector now targets the actual #id-recent-track element.

- Chromium QA now passes desktop profile rendering, all five desktop tabs, country flag, editor open/close, and all five 390px mobile tab activations with no horizontal overflow. It then reaches the mobile avatar picker; its full-height assertion needs a measured screenshot before deciding whether the app or the threshold is wrong. The QA now captures the mobile viewport and logs the measured sheet height before that assertion.

- QA revealed the avatar picker is intentionally opened from the Profile Editor's dedicated avatar action (#id-sheet-avatar), not by clicking the profile avatar itself. Updated desktop/mobile browser tests to follow that real interaction path and verify the modal is actually visible before measuring it.

- The first mobile-avatar QA adjustment missed one remaining direct avatar-button click in the fixture; that path opens the profile editor, not the avatar picker. Replaced it with the editor's avatar action and an explicit modal-visible assertion before measuring the sheet.

- Latest browser QA run succeeds end-to-end: desktop profile and all five tabs; 390px mobile with no horizontal overflow; bottom navigation visible (display:grid); all five mobile tabs switch; avatar picker sheet measured 844px high; confirmation bar clears the bottom nav; avatar cancel/save/X, country cancel/save, and profile editor open/close all pass. Browser console errors are empty. Added a dedicated mobile-profile screenshot capture before opening the avatar sheet for visual inspection.

- Final verification at commit 587d8fd: focused account startup regression test passed; Chromium browser QA passed at desktop 1440px and mobile 390px. Results: all five desktop and mobile tabs activate; mobile nav display is grid; no horizontal overflow or browser JS errors; avatar picker sheet is 844px high; avatar save/cancel/X, country save/cancel, editor open/close, and confirmation-bar clearance all pass. The full legacy repository test command remains red at 102/131 (29 failures), mainly stale markup/style expectations from earlier profile/security redesign iterations; do not report the whole repository suite as passing. PR #29 remains open and mergeable. No main-branch change or Cloudflare production deployment was made.



## 2027-01-01 — Ochre ID Oyunlar sekmesi mobil düzenlemesi
- Yalnızca Ochre ID içindeki Oyunlar sekmesi güncellendi. Kütüphane iki sütunlu 4:3 kapak kartlarına, altın oyun kolu ikonuna, kapak sol üstünde durum hapına, tek satır oyun adına, platform satırına ve kartın altına tam genişlik Detaylar düğmesine geçirildi. Arama alanının altına Tümü / PC / Android / Yakında filtreleri eklendi.
- Başarım kataloğu boşken sahte isim veya numara üretilmiyor; dört satırda Gizli Başarım / Kokvara Oath ile açılacak. / Kilitli gösteriliyor. Satırlar 56px hedef yüksekliğinde; kilit ikonu 40px ve metin/status kolonları dar ekranda taşmayı önleyecek şekilde sınırlandı. İlerleme 0/4 ve 6px çubukla sunuluyor.
- Son Oynanan bölümü oturum yokken de 16:9 Kokvara Oath görsel kartını gösteriyor; oturum geldiğinde son oturuma dönüşüyor. Boş Oyun Geçmişi bölümü 13px sessiz metin dışında alan kaplamıyor.
- Hesap üst çubuğundaki varsayılan yıldız avatarı tilki ikonuna alındı; hesap düğmesi küçük yuvarlak avatar olarak gösteriliyor.
- Kütüphane fallback'i yalnızca Kokvara Oath / PC · Android / Geliştirme Aşamasında bilgisini kullanıyor; başarı kataloğu veya oturum verisi uydurulmuyor. Mevcut hesap başlatma, kimlik doğrulama, diğer sekmeler ve alt navigasyon dosyalarına kapsam dışı değişiklik yapılmadı.
- Kaynak dalı: `feat/ochre-id-games-redesign-20270101`. `main` değişmedi; production deploy başlatılmadı. Cloudflare Pages PR preview build kontrolü ve 390px tarayıcı görsel QA sonucu ayrıca kaydedilecek.


## 2027-01-01 — Oyunlar sekmesi 390px doğrulaması ve son durum
- Son uygulama commit'i: `7bf2cf422606e827af0e00bb13f6973af7c5af81` (Oyunlar sekmesi branch preview). Kütüphane 2 sütun / 14px aralık / 4:3 degrade kapak / 36px altın gamepad / kapak içinde tek satır geliştirme durumu / tek satır oyun adı / 12px platform satırı / tam genişlik Detaylar düğmesi ile düzenlendi. Arama altına Tümü-PC-Android-Yakında filtreleri eklendi.
- Boş Son Oynanan alanı Kokvara Oath için 16:9 feature karta dönüştü; oyun adı sol altta, Yakında hapı sağ altta. Gerçek oturum varsa en son oturumun oyununa dönüşüyor. CSS'te üretim sırasında oluşturulan son oynanan sınıfları doğru class selector'larıyla hedeflendi; eski 54x48px yükseklik kuralı 16:9 oranını ezdiği için `height:auto!important` ile düzeltildi.
- Başarım kataloğu boşken dört adet Gizli Başarım / Kokvara Oath ile açılacak. / Kilitli satırı; 40px kilit, 56px satır, 6px ilerleme ve 0/4 sayacı kullanılıyor. Katalogdan uydurma ad üretilmiyor. Boş geçmiş 13px muted metinle kalıyor.
- GitHub Actions tarayıcı QA'sında 390px Games görünümü ölçüldü: yatay taşma yok (document/body 390px), kütüphane kart oranı 1.33, başlık tek satır ve kapak altında, geliştirme etiketi görünür, Detaylar düğmesi kart genişliğinde, 4 başarım satırı, kilitli durum sağa taşmıyor, Son Oynanan oranı 1.78, bölüm aralıkları 24px. 1440px masaüstünde taşma yok; beş sekme masaüstü ve mobilde açılıyor. Mobil ekran görüntüleri QA çıktısından görsel olarak incelendi.
- Node regresyon işinde odaklanmış hesap başlangıç testi geçti; tüm depo paketi 134 testten 106 geçti / 28 başarısız. Kalanlar mevcut Profil/Güvenlik/Arkadaşlar beklentileri ve eski oyun kütüphanesi test varsayımlarıyla ilgili; bu görev kapsamında diğer sekmelerin koduna dokunulmadı. Tam paket yeşil değil; bu nedenle tam test başarısı iddia edilmiyor.
- Cloudflare Pages preview son uygulama commit'i için başarılı: `https://feat-ochre-id-games-redesign.ochre-foundry.pages.dev`. Production deploy, merge ve main değişikliği yapılmadı. PR #29 açık bırakıldı.


## 2027-01-01 — Oyunlar sekmesi son doğrulama
- Son uygulama/preview kaynak commit'i: `22e3216814213c6ac3f29e064972f2922dcce792`. Cloudflare Pages Preview başarılı; branch önizleme: `https://feat-ochre-id-games-redesign.ochre-foundry.pages.dev`. Son commit yalnızca Games CSS cache anahtarını yeniledi; üretim yayını veya main değişikliği yok.
- 390px Chromium QA: yatay taşma yok; bir Kokvara Oath kartı, 4:3 kapak, tek satır başlık, kapak altında metin, görünür Geliştirme Aşamasında hapı, tam genişlik Detaylar, dört başarım satırı, sağa taşmayan Kilitli metni, 16:9 Son Oynanan kartı ve 24px bölüm aralıkları doğrulandı. Başarım ekran görüntüsü de görsel olarak incelendi; satırlar ve 0/4 ilerleme çubuğu çakışmıyor. 1440px masaüstünde de yatay taşma yok; beş sekme masaüstü ve mobilde açılıyor.
- Oyunlar kapsamındaki regresyon kontrolleri (35–42 ve 50 numaralı testler) geçti. Tam depo test paketi 134 testten 110 geçti / 24 başarısız; kalanlar eski Profil, Güvenlik, Arkadaşlar, üst bar ve bazı önceki elden teslim beklentileri. Bu nedenle tam test paketi yeşil değil; kalan kapsam dışı testler bu görevde düzeltilmedi.
- PR #29 açık ve merge edilmedi. `main` ve production deploy değişmedi. Oyunlar sekmesi görevi tamamlandı; sonraki komut bekleniyor.


## 2027-01-01 — Son küçük düzeltme: geliştirme etiketi
- 390px tarayıcı QA'sında geliştirme durumu rozetinin eski grid yerleşiminden sağa kaydığı ve başlığının büyük harf/ellipsis ile kesildiği saptandı. Eski grid-column/grid-row/justify-self etkileri kaldırıldı; rozet kapak sol üstüne sabitlendi, 11px tek satır ve tam `Geliştirme Aşamasında` metni olacak şekilde düzeltildi. Son ekran görüntüsünde tam etiket okunuyor.
- Son kaynak commit'i: `d89cc036bc046fd5b9d5dcb94bfc76cfd0fd445f`. Cloudflare Preview başarılı. 390px QA: overflow=false; 4:3 kapak; başlık tek satır; rozet 11px, tam metin, kapak içinde; Detaylar tam genişlik; dört başarı satırı; 16:9 Son Oynanan; bölüm aralıkları 24px. Masaüstü 1440px overflow=false; tüm beş sekme açılıyor.
- Oyunlar'a özel testler 35–42 ve 50 geçti. Genel depo testi 110/134 geçti; kalan 24 başarısız eski Profil/Güvenlik/Arkadaşlar ve kapsam dışı yerleşim beklentileridir. Bu görevde bu sekmelerin koduna dokunulmadı. `main` ve production deploy değişmedi.


## 2027-01-01 — Oyunlar sekmesi tam yeniden tasarım
- Kullanıcının 5 parçalı şartnamesi doğrultusunda yalnızca Ochre ID içindeki Oyunlar sekmesi yeniden kuruldu. Sıra: üst blok, Öne Çıkan, Kütüphanem, Oyun Hakkında, Yol Haritası, Sosyal ve Kayıt.
- Öne çıkan kapak 16:9 dağ silüetli konsept tasarım; kütüphane iki sütun, 4:3 kapak, 36px aksiyon satırı ve ikinci yuvada Yeni oyun yakında. Sekiz metrik kutusuz 4×2 düzende.
- Başarımlar dört dairesel kilit, tek açıklama ve nadirlik göstergesiyle sunuluyor; eski tekrar satırları görsel olarak gizli kalırken mevcut hesap veri kaynağı korunuyor.
- Oyun Bilgisi altı satır; üç görsel şeridi açıkça konsept yer tutucu olarak etiketli. Gerçek günlük verisi bulunmadığından Geliştirme Günlüğü kartı gösterilmiyor.
- Arkadaş avatarları, bulut kayıtları ve etkinlikler mevcut hesap DOM verisinden okunuyor. Eksik sayılar uydurulmuyor; bulut kayıtlarının oyun çıkışında aktif olacağı belirtiliyor.
- CSS yalnızca Games paneli altında kapsamlandı. Main ve production değiştirilmedi. 390px Chromium QA ve Cloudflare Pages Preview sonucu commit sonrasında ayrıca doğrulanacak.


- 390px Chromium doğrulaması tamamlandı: sayfa yatay taşma yok; öne çıkan 16:9, kütüphane 4:3, Detaylar 36px, 8 metrik, 4 dairesel başarım kilidi, 6 oyun bilgisi satırı, 3 konsept yer tutucu ve 4 yol haritası adımı ölçüldü. Browser console hataları boş; masaüstü 1440px ve mobil 390px beş sekme geçişleri, avatar/ülke düzenleme akışları geçti.
- İlk QA koşusu, metrik kaynaklarının yanlış blok kapsamına alınması nedeniyle bir JS ReferenceError gösterdi; değişkenler Games başlatma kapsamına taşındı. Sonraki Chromium koşusunda BROWSER_ERRORS=[] ve GAMES_MOBILE_390 overflow=false doğrulandı.
- Yeni tasarımın Games test seçicisi ve eski portal testindeki kaldırılmış Son Oynanan kartı beklentisi yeni yapıya uyarlandı. Genel depo testinde kalan eski Profil/Güvenlik/başlık test başarısızlıkları kapsam dışıdır; bu alanların kaynak dosyaları değiştirilmedi.


- Nihai QA özeti (kaynak commit aacd16dc1931d2ee009d224057200c8b0c4f1c85): Chromium 390px ekran görüntüleri Öne Çıkan, Başarımlar/Oyun Bilgisi ve Sosyal ve Kayıt konumlarında görsel olarak incelendi. Yatay sayfa taşması yok; galeri kendi yatay şeridinde kalıyor. 1440px masaüstü taşma yok.
- Tarayıcı QA: BROWSER_ERRORS=[]; beş masaüstü ve beş mobil sekme geçişi, avatar/ülke onay ve iptal akışları geçti. Games ölçümleri: 16:9 öne çıkan, 4:3 kütüphane, 36px Detaylar, 8 metrik, 4 başarım kilidi, 6 bilgi satırı, 3 konsept görsel, 4 yol haritası adımı.
- Node tam depo paketi halen başarısız; kalan 20 başarısız beklenti Profil, Güvenlik, hesap başlığı ve önceki arayüz iterasyonlarına ait. Bu alanların uygulama dosyaları bu görevde değiştirilmedi. Yeni Games regresyon testleri ve Games tarayıcı QA kontrolleri geçti.
- Nihai Oyunlar arayüzü kaynak commit'i: `c91d110564527a2ef266a0db800d779dbbf863cd`. PR #29 açık ve birleştirilmedi; main ve production deploy değişmedi.

- 390px ekran görüntüsünde ikinci metrik satırındaki Ekran Görüntüsü etiketinin kırpılmaması için mobil istatistik etiketleri kontrollü biçimde iki satıra izin verecek şekilde düzeltildi; diğer kartlar ve sayfa taşma sınırı değişmedi. CSS cache anahtarı yenilendi.


- Son uygulama commit'i c91d110564527a2ef266a0db800d779dbbf863cd için Chromium QA tekrarlandı: 390px taşma yok; tam metrik etiketleri kırpılmıyor; BROWSER_ERRORS=[]; Games ölçümleri ve 1440px masaüstü kontrolü geçti. Browser QA tüm beş desktop/mobile sekme geçişini de geçti.
- Son test güncellemesi, yalnızca AAA CSS cache anahtarı yenilendiği için JS ve redesign CSS'in önceki cache anahtarlarını koruduğunu test beklentisine yansıtır. Games'e özel testler yeşil; tam depo paketi halen eski profil/güvenlik/başlık testleri nedeniyle kırmızı.


## 2027-01-01 — Oyunlar sekmesi son cila
- Yalnızca Oyunlar sekmesinin ölçüleri ve boşlukları sıkılaştırıldı; bölüm sırası ve içerik yapısı korundu. Kütüphane kartından yinelenen İstek Listesi/Detaylar eylemleri kaldırıldı; ikinci yuva 4:3 kapak yüksekliğine sabitlendi.
- Kütüphane kapağı KO harfleri yerine Öne Çıkan kapakla aynı dağ silüeti ve KOKVARA OATH kelime işaretini kullanıyor. İstatistik etiketi Görüntü oldu; tüm metrik etiketleri tek satır.
- Ekran görüntüsü şeridindeki konsept rozetleri ve figcaption tekrarları kaldırıldı; tek satır açıklama: “Konsept görseller, oyun içi görüntü değil.”
- Arkadaş şeridi gerçek arkadaş avatarlarını en fazla üç öğe olarak gösteriyor; kalan yuvalar boş dairelerle tamamlanıyor ve dördüncü daire davet eylemi. Açıklama ve davet hapı korunuyor. Bulut notu tek satır, depolama çubuğu 6px.
- Oyunlar paneli yatay iç boşluğu 20px, üst bar düğmeleri 40px ve oyunlar alt boşluğu 110px olarak ayarlandı. Diğer sekmelerin görsel stilleri değiştirilmedi.
- main değişmedi; production deploy ve Actions workflow başlatılmadı. Özellik dalı preview ve 390px Chromium görsel doğrulaması ayrıca kontrol edilecek.

- Son cila commit'i `a2e13340663643971f26430a4ad2d1a226308014` özellik dalına işlendi. GitHub doğrulamasında `main` HEAD'i `120e6e937731da87b7d0b504553e2f3baee358b0` olarak değişmeden kaldı; PR #29 açık. Preview URL mevcut, ancak bu oturumun tarayıcı ortamı Cloudflare preview alan adına erişemediğinden gerçek 390px ekran görüntüsü doğrulaması yapılamadı. Browser QA betiği yeni ölçümleri kontrol edecek şekilde güncellendi; Actions workflow kullanıcı talebi dışında başlatılmadı.


## 2027-01-01 — Oyunlar cila önizleme düzeltmesi
- Önceki kaynak commit'lerinde `[skip ci]` kullanıldığı için Cloudflare Pages preview build'leri atlanmış; GitHub kaynak kodu güncel olsa da preview eski kalmış. Bu düzeltme normal commit ile branch preview build'ini tetikleyecek.
- CSS cascade düzeltmesi: Oyunlar sekmesinde üst `id-tab-content` yan dolgusu sıfırlandı ve `games-section` tam 20px yan boşluğa sabitlendi; bölüm başlıkları ve alt başlıklar zorunlu system-ui sans-serif oldu. Arama 40px, filtre 32px, etiket 28px, eylemler 36px, istatistik sayıları 18px olarak sabitlendi.
- Üst site çubuğundaki tema, hesap ve menü kontrollerinin flex-basis dahil 40px olması sağlandı. Hesap bağlantısında metin gizlenerek ikon ortalandı. Alt içerik boşluğu 110px, bulut çubuğu 6px ve açıklama tek satır.
- Browser QA'da eksik `stats` ölçümü eklendi; 390px kontrolü artık gerçek yan boşluk, başlık fontları, arama/filtre/etiket ölçüleri ve üst kontrol boyutlarını da doğruluyor.
- `main` ve production deploy değişmedi. Preview doğrulaması yeni Cloudflare Pages build'i tamamlandıktan sonra yapılacak.

- 390px Chromium QA, önceki cila commit'inde tüm hesaplanan ölçüleri doğruladı (20px gerçek yan boşluk, 40px üst kontroller, sans-serif alt başlıklar, 40/32/36/28px kontroller, tek satır metrikler, avatar şeridi, 6px bulut çubuğu ve 110px alt boşluk). Tarayıcı testi yalnızca metrik etiketinin beklenen metnindeki `Görünt`/`Görüntü` yazım farkında durdu; test beklentisi doğru görünen `Görüntü` metnine güncellendi. Diğer profil/güvenlik testlerindeki mevcut regresyonlar bu görev kapsamı dışındadır.

- Browser QA 390px ölçümlerinde bütün Games boyut ve hizalama kontrolleri geçti. Son tek hata, testin `Görüntü` etiketini yanlışlıkla `Görünt` beklemesiydi; hem aranan hem beklenen değer `Görüntü` olacak şekilde düzeltildi. Testin yeniden çalışması bekleniyor.

- Browser QA ölçüm nesnesindeki eski `topButtonSize` assertion'ı kaldırıldı; yerini üç gerçek üst kontrolün `[40,40,40]` ölçüsünü ayrı ayrı doğrulayan `topControlSizes` kontrolü aldı. Bu yalnızca test düzeltmesidir.

## 2027-01-01 — Oyunlar son görsel QA rötuşu
- 390px Chromium ekran görüntülerinde temel ölçüler doğrulandı: 20px yatay boşluk, 40px üst kontroller, 40px arama, 32px filtre, 28px etiket, 36px eylem, tek satır istatistik/açıklama, 4:3 kütüphane kapakları ve 16:9 öne çıkan kapak. Kütüphane eylem tekrarları yok; dağ kapağı/kelime işareti var; alt başlıklar system-ui sans-serif.
- Arkadaş davet yuvasındaki tam genişlikli artı glifi Chromium fontunda kareye dönüştüğü için ASCII + olarak değiştirildi.
- Sosyal ve Kayıt son grubunun ek alt margin/padding'i kaldırıldı. Sabit alt navigasyon 64px kabul edilerek mobil Oyunlar içeriğinin sonu ile navigasyon üstü arasında tam 110px kalacak şekilde alt dolgu calc(110px + 64px + safe-area) olarak ayarlandı; browser QA bu mesafeyi gerçek scroll sonunda ölçüp doğrulayacak.
- Cache anahtarı games-final-5; yalnızca Oyunlar sunumu, avatar artı glifi ve ilgili QA beklentileri değiştirildi. main ve production deploy değişmedi.

- Son alt navigasyon boşluğu için browser QA, mobil alt padding değerini 174px (110px istenen açıklık + 64px sabit navigasyon) olarak kontrol ediyor; ayrıca gerçek scroll sonunda içerik/nav aralığını doğrudan 110px ölçüyor.

- 390px gerçek scroll ölçümünde önceki 174px alt dolgu 150px görünür açıklık üretti. Gerçek tarayıcı ölçümüne göre 40px azaltılarak 134px yapıldı; browser QA son durumda menü üstü açıklığın tam 110px olduğunu doğruluyor.

- Son Games CSS regression testindeki font-family assertion'ı, gerçek ortak selector `#games-section :is(h3,h4,h5)` yapısına uyarlandı. 390px tarayıcı QA ölçümleri tüm oyunlar kontrollerinde geçiyor; full repository testleri diğer profil/güvenlik alanlarında önceden var olan başarısızlıklar içeriyor.

## 2027-01-01 — Oyunlar öne çıkan etiket ve eylem hizası
- Öne çıkan Kokvara Oath kartında Aksiyon, RPG, Tek Oyuncu ve Türkçe etiketleri kullanılabilir yatay alan boyunca dengeli dağıtıldı; dar ekranlarda satır kırılması korunuyor.
- Platform bilgisi ayrı satırda kaldı. İstek Listesi ve Detaylar artık aynı sağa yığılmış buton grubu değil; kartın tam genişliğinde eşit iki sütun olarak sol/sağ kenarlara yerleşiyor.
- Değişiklik yalnızca Oyunlar öne çıkan kartının CSS'i ve hesap sayfasındaki ilgili CSS cache anahtarıdır. Diğer sekmeler, veri/etkileşim kodu, main ve production değiştirilmedi.

- İlk görsel QA ekran görüntüsünde etiketlerin dört noktaya dengeli dağıldığı ve İstek Listesi/Detaylar düğmelerinin tam genişlikte sol/sağ hizalandığı görüldü. Yeni iki satırlı eylem yerleşimi sonrasında mobil alt boşluk ölçümü 109px çıktı; 1px düzeltme ile hedef 110px'e geri alındı. Tarayıcı QA yeniden çalıştırılıyor.

- QA beklentileri, yeni kart düzeninin dört etiketi satır boyunca dağıttığını ve İstek Listesi/Detaylar düğmelerinin eşit genişlikte sol/sağ sütunlara oturduğunu ölçüyor. Alt boşluk kontrolü Chromium'un 1px yuvarlama farkını tolere edecek şekilde 109–110px aralığına alındı; mevcut 134px CSS dolgusu korundu.

## 2027-01-01 — Arkadaşlar sekmesi
- Yalnızca Arkadaşlar paneli yeniden düzenlendi: eski 07 / OCHRE SOCIAL başlığı ve AKTİF ŞİMDİ bloğu kaldırıldı; 24px başlık, arkadaş sayısı hapı, açıklama ve Tümü/Mesajlar/İstekler/Davet Et segmentleri eklendi.
- Palet yalnızca #friends-panel kapsamında #101014, #18181C, #D9A441, #EDEDEF ve #96969E olarak sınırlandı; yatay boşluk 20px ve tipografi system-ui sans-serif.
- Tümü ve İstekler mevcut arkadaş kayıtlarını filtreler. Mesajlar ve davet görünümü, ilgili servis işlevleri henüz mevcut olmadığından açık ve doğru durum mesajları gösterir; sahte mesaj veya davet verisi üretilmez.
- Diğer sekmelerin HTML/CSS davranışları değiştirilmedi; yalnızca Arkadaşlar panelini oluşturan redesign JS bloğu ve onun cache anahtarı güncellendi.

- Son boş durum cilasında eski OCHRE SOCIAL / OYUNCU LİSTESİ mikro etiketi de gizlendi; böylece eski sosyal bölüm başlığı görselde tekrar etmiyor.
