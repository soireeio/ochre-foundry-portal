# OCHRE FOUNDRY — CORPORATE PORTAL / KOKVARA OATH WEB MEMORY
Updated: 2026-12-28

## Purpose
The staged migration branch makes Ochre Foundry's bilingual corporate portal the root site at https://ochre-foundry.pages.dev. The KOKVARA OATH game page is preserved at /games/kokvara-oath/ with the current main-branch game content and assets. The existing production main branch remains unchanged until a separate Cloudflare Pages project and routing are verified.
The site is an information, account and release portal, NOT a browser-playable game. Never add a PLAY button, browser game launcher or browser gameplay flow.

## Design direction
- Turkic mythology and Central Asian steppe atmosphere.
- Obsidian black and antique bronze as primary colors; silver and steppe green accents.
- Cinematic but lightweight visuals; responsive mobile-first layout.
- Turkish and English language support, extensible for future locales.
- Sections: home, game overview, story/world, mythology, blessings, creatures, characters, media, PC/Android downloads, release history and support.
- Do not invent download URLs or claim builds are available until verified.

## Hosting and build
- Cloudflare Pages site repository: soireeio/ochre-foundry-portal (repository renamed from Veyrath-Web), default branch main.
- wrangler.toml publishes ./site.
- Migration branch homepage: site/index.html (Ochre Foundry); KOKVARA OATH page: site/games/kokvara-oath/index.html.
- Styling: site/assets/*.css.
- Localization: site/assets/site-i18n.js.
- Keep generated Godot exports out of this website repository unless specifically needed for a verified public release.

## Size audit (2026-12-04)
- GitHub repository metadata reports size 347011 KB (~339 MiB). This is repository storage size, not the bytes served to a website visitor.
- wrangler.toml explicitly sets pages_build_output_dir = "./site"; therefore only the site directory is configured as the Pages output.
- Recent history contains many repeated commits named "Publish Veyrath Web game build" on Dec 2–3. This is a strong lead that repeated game exports/binaries or other generated artifacts are inflating Git object history.
- A historical audit of the 10 latest "Publish Veyrath Web game build" commits found 10 distinct `game/index.pck` blobs. Each PCK is about 68,243,008 bytes (~65.1 MiB); the current `game/index.wasm` is 35,376,909 bytes (~33.7 MiB). These exports were committed repeatedly to the website repository and are the confirmed source of substantial Git history growth. The repository's 347,011 KB size is therefore consistent with multiple historical PCK versions, stored in Git's compressed pack format. The active Pages output remains only `site/`, so these root `game/` files are not part of the configured website output.
- Do not rewrite Git history or delete build artifacts without owner approval and a backup. Prefer keeping generated game exports out of the web source repo and publishing game builds as release assets / external download artifacts.
- Current page has references to assets under site/assets; preserve them unless replacements are verified.

## Public copy rules
- Public copy describes KOKVARA OATH as a single-player 3D action-adventure RPG following Alp; never claim character/class selection, dual daggers, or a selectable warrior roster.
- Describe combat as a development focus around sword and bow; do not present unverified mechanics as released features.
- Public story synopsis may mention the confirmed family-history core: mother founded the alliance after the Winter of Three Roads and died protecting civilians at the Narrow Pass; father survived as second-in-command; Bars Han later united armies under the Single Command. Do not invent personal names or unconfirmed chronology.
- World design may be described as one continent, nine main regions and one central Ulukayın. Do not invent the names or descriptions of the five regions that are not yet designed. Sakin Oba is a separate prologue area, not one of the nine regions.
- Do not publish internal development issues, pipeline/CI details, model import/visibility bugs, DEV editor tools, save keys, or unfinished implementation notes. Do not reveal the three endings or the sequel concept.
- Clearly distinguish concept/interface artwork from gameplay screenshots. No public APK/Windows download links until a verified official release exists. No browser PLAY button or browser-play flow.

## Visual design rules
- Website art direction: premium ash-steppe dark fantasy, with obsidian/charcoal, antique bronze, muted ivory, weathered stone and restrained steppe-green accents.
- Use the original KOKVARA OATH world-seal inspired by Turkic tamga geometry; do not present invented marks as authentic historical tamgas.
- Keep hero composition cinematic and left-aligned on desktop, legible on mobile; retain lightweight CSS/vector effects and reduced-motion support.
- Preserve existing site structure, verified copy, TR/EN support, mobile navigation, download/release behavior, accessibility and Pages output path. Never add browser-play functionality.

## Change log
- 2026-12-09: Refined the header into a compact Ulukayın-mark + Veyrath wordmark lockup, centered the hero title and supporting content to balance the composition, and reduced oversized hero/section/card spacing to remove excess empty space. Preserved mobile breakpoints, language behavior, release/download flow and reduced-motion support. Pipeline not run; live visual verification pending.
- 2026-12-09: Replaced the blurry raster header logo with a crisp live-text VEYRATH wordmark; removed the hero title's inherited clipping/transparent-fill and shadow-filter styling so the game name stays sharply readable across desktop and mobile. No pipeline run.
- 2026-12-09: Added `veyrath-kadim-atlas.css` as the final visual layer: deeper ash-steppe contrast, antique-bronze framing, stronger cinematic hero composition, responsive world-stat band, elevated mythology/character/lore cards, centered story excerpt treatment with Ulukayın watermark, refined download/update/media/FAQ/footer surfaces, and reduced-motion/mobile rules. Simplified the hero line in Turkish and English to preserve mystery. Kept the existing page sections, release safeguards, bilingual behavior, no-browser-play rule and verified asset paths. Pipeline was not run; live visual deployment remains unverified.
- 2026-12-09: Replaced the public story synopsis with a short atmospheric teaser in Turkish and English. Removed named characters, family history, political factions, chronology and plot explanations from the story section; kept four brief paragraphs that create curiosity without revealing the narrative. No other site sections or release behavior changed.
- 2026-12-09: Rebuilt the homepage visual hierarchy with the Ashen Atlas art direction: a dedicated Ulukayın vector hero illustration, stronger editorial typography, a cinematic left-aligned title composition, a compact world-design stat band, and consistent premium panel treatments. Added Turkish/English localization for all new labels. Preserved the confirmed one-continent / nine-main-region / one-Ulukayın world facts, official download-only behavior, responsive navigation, accessibility, and reduced-motion support. No browser PLAY flow or unverified release links added.

- 2026-12-04: Aligned the combat overview in both languages with the planned sword, bow, shield and magic set, including combos, dodges and parries; removed the unsupported dual-dagger claim.

- 2026-12-04: Expanded the story section using the established single-player arc and blessing progression; replaced generic combat archetypes with the established character identities Alp, Korkut Ata and Aybike. Added a five-question FAQ that clearly states development status, target platforms, no browser gameplay, no announced release date, and the current concept-art status.
- 2026-12-04: Completed Turkish/English coverage across the main page, story, characters, mythology, FAQ, media, support and release-feed labels. The language switch now updates page metadata and dynamic release UI; storage access is guarded.
- 2026-12-04: Added canonical and social preview metadata, VideoGame structured data, robots.txt, sitemap.xml and a branded 404 page. Added a skip link, visible keyboard focus, FAQ accordion styling, and gallery focus restoration. Release feed uses normal browser caching instead of forcing no-store requests.
- 2026-12-04: Added mythology/lore and story sections; added a Turkish/English switcher and refreshed the visual palette toward obsidian, bronze, silver and steppe green. Fixed the missing locale script include and support-link translation. Deployment/live visual verification still pending.
- 2026-12-04: Audited 10 recent game-publish commits; each introduced a distinct ~65.1 MiB PCK blob. Updated the game workflow to stop pushing browser exports into this website repository. Historical blobs remain in Git history; no history rewrite or destructive cleanup was performed.
- 2026-12-04: Reviewed the current site source with the App Check checklist and responsive/browser QA guidance. Fixed the tablet-width navigation overflow risk by collapsing navigation through 900px, gave the language switch a 44px minimum touch height, and disabled the animated hero background plus header backdrop filtering on tablet/mobile to reduce GPU and battery cost. Source-level checks are being rerun; live browser screenshot verification remains unavailable because the public pages.dev URL could not be opened in the inspection session.

- 2026-12-09: Reworked public Turkish/English copy to remove unsupported class selection, dual-dagger and “three powers” claims; added the confirmed Alp family/alliance/Single Command story premise, one-continent/nine-region/one-Ulukayın world design, and a single-player clarification. Kept the sequel, endings, DEV tools and internal technical status out of public copy. Download section now clearly states that no public official build has been released; no fabricated links or dates were added.

- 2026-12-09: Added a dedicated premium visual layer (`veyrath-ascension.css`) and original Veyrath world-seal vector. Updated the site toward a cinematic ash-steppe / obsidian / antique-bronze identity with a left-aligned hero, refined navigation, richer cards, mythic motifs, story/download/gallery polish and responsive/reduced-motion rules. No lore or release claims added; existing content, bilingual system and download behavior preserved.


## 2026-12-13 — KOKVARA OATH marka geçişi
- Kullanıcı onayıyla sitenin görünen marka metinleri KOKVARA OATH olarak güncellendi. `site/index.html` içindeki başlık, SEO/Open Graph açıklamaları, yapılandırılmış veri, navigasyon, dünya/karakter/bestiary metinleri, medya açıklamaları, SSS ve footer; `site/assets/site-i18n.js` içindeki Türkçe ve İngilizce karşılıkları yenilendi.
- GitHub kaynak repo adı `Veyrath-Web`, oyun repo adı ve teknik asset/CSS dosya adları korundu. Pages'in varsayılan `pages.dev` alt alan adı GitHub kaynak kodundan değiştirilemez; Cloudflare Pages proje adı/alan adı ayrıca güncellenmeden canonical URL eski adresi göstermeye devam eder. Bu nedenle mevcut yayındaki adresi bozmamak için canonical/og:url ve auth redirect adresi bu committe değiştirilmedi.
- Site yayın ayarı `./site` olarak korundu. Site commit'i `[skip ci]`; canlı deploy ve görsel tarayıcı QA henüz doğrulanmadı.


## 2026-12-13 — KOKVARA OATH yeni Pages alan adı ve SEO geçişi
- Yeni Cloudflare Pages projesi `kokvara-oath` oluşturuldu; doğrulanmış resmî adres `https://kokvara-oath.pages.dev/`.
- `site/index.html` içindeki canonical, Open Graph URL/görsel adresleri ve VideoGame yapılandırılmış veri URL'si yeni domaine geçirildi.
- `site/sitemap.xml` ve `site/robots.txt` yeni domaine geçirildi. Eski `veyrath.pages.dev` Pages projesi kullanıcı tarafından silindi.
- Kaynak commit'i `[skip ci]` ile kaydediliyor; Cloudflare Pages Git entegrasyonu `main` dalındaki commit'i otomatik deploy edecek. Canlı deployment doğrulaması commit sonrasında ayrıca yapılacak.


## 2026-12-13 — Görsel tema sadeleştirme ve KOKVARA OATH kimliği
- Ana sayfanın önceki görünümü, inline CSS ve dokuz ayrı görsel katmanın aynı bileşenleri tekrar tekrar ezmesi nedeniyle tutarsızlaşmıştı. Tek bir düzenli tasarım dosyasına (site/assets/kokvara-oath-theme.css) geçildi; eski katmanlar HTML'den çıkarıldı.
- Yeni görsel yön: editoryal ve sinematik bozkır karanlık-fantastik estetiği; obsidyen/charcoal zemin, ölçülü eskitilmiş bronz, kemik beyazı ve sınırlı bozkır yeşili. Büyük merkezlenmiş tipografi, aşırı parıltı, yoğun çerçeve ve her bölümü aynı karta çeviren görünüm azaltıldı. Masaüstünde sola hizalı hero, daha net tipografik hiyerarşi, daha kontrollü boşluk ve mobil menü düzeni kuruldu.
- Eski fotoğraf 1796033156062.jpg artık ana sayfa, galeri veya sosyal paylaşım görselinde kullanılmıyor. VeyRath yazılı eski logo/favikon kullanılmıyor; favicon olarak metinsiz dünya mührü SVG'si ayarlandı. Galeri konsept sahnesi, dünya mührü ve sahne tasarımıyla güncellendi. Görünen marka yalnızca KOKVARA OATH.
- İndirme/release JS akışı, TR/EN metin sistemi, erişilebilir menü ve lightbox davranışı, bölüm kimlikleri, SEO canonical ve Cloudflare Pages site/ çıkış yolu korundu. Oynanış/indirme iddiası eklenmedi.
- Kaynak seviyesinde düzenleme yapıldı; canlı tarayıcı ekran görüntüsü ve gerçek cihaz görsel QA bu ortamda alınamadı. Yayın ve mobil görünüm ayrıca doğrulanmalı.


## 2026-12-13 — Kapsamlı sinematik site deneyimi
- Mevcut tema katmanının üzerine ayrı bir deneyim CSS dosyası eklendi; mevcut sayfa yapısı ve doğrulanmış metinler korunarak renk kontrastı, tipografik ölçek, hero kompozisyonu, kart derinliği, buton geri bildirimleri, bölüm ayrışması ve mobil düzen güçlendirildi.
- Yeni Ulukayın atlas bölümü, tek kıta / dokuz ana bölge / merkezî Ulukayın ilişkisini coğrafi harita iddiasında bulunmadan kavramsal şema olarak gösterir. Dokuz düğüm etkileşimlidir; henüz açıklanmamış bölge adları veya coğrafi ayrıntılar uydurulmaz.
- Yeni deneyim betiği kaydırma ilerleme çizgisi, yukarı dön kontrolü, görünür alana giriş animasyonları, aktif bölüm navigasyonu, atlas seçimleri ve düşük maliyetli masaüstü parallax/ışık tepkileri sağlar.
- Dokunmatik cihazlarda hover/parallax etkileri devre dışı; prefers-reduced-motion desteği korunur. Var olan menü, galeri lightbox, TR/EN sistemi ve resmî release feed akışı değiştirilmedi.
- İndirme bağlantısı, oynanış videosu, fragman veya yayımlanmış sürüm varmış gibi gösterilmez. Bu commit kaynak güncellemesidir; Cloudflare yayını ve gerçek cihaz ekran görüntüsü henüz doğrulanmamıştır.


## 2026-12-13 — Görsel kimlik ve arayüz yeniden düzenlemesi
- Resmî oyun sitelerinin (God of War Ragnarök, The Witcher 3, Ghost of Tsushima) anlatı hiyerarşisi, bölge keşif sunumu, karakter/özellik ayrımı ve görsel ritmi referans alınarak site yeniden ele alındı; doğrudan kopya tasarım yapılmadı.
- Hero başlığı arkasındaki eski kapı/halka kompozisyonu kaldırıldı; metin alanı solda temiz bırakılan, Ulukayın silüetini sağda kullanan yeni özel SVG bozkır sahnesi eklendi.
- Kart aileleri birbirinden ayrıştırıldı: oyun özellikleri, mitolojik figürler, karakterler ve kadim anlatılar için ayrı yoğunluk ve yüzey dili tanımlandı. Butonlar ortak ölçü, kenar, hover ve basma davranışına çekildi.
- Dokuz bölge atlası dengeli iki kolonlu kompozisyona alındı; dar ekranlarda hem görsel hem seçim paneli yatayda ortalandı. Bölge seçicilerinde dokuz öğeli düzen ve dokunma hedefleri korundu.
- Türkçe/İngilizce metinde “Seçimlerin” başlığı “Kararların etkisi” olarak netleştirildi. Yayın/indirme iddiaları, TR/EN davranışı, release API, erişilebilirlik ve reduced-motion desteği korunuyor.
- Kaynak değişiklikleri [skip ci] ile kaydedilecek. Gerçek tarayıcı ekran görüntüsü ve cihaz QA aracı bu oturumda mevcut olmadığından görsel doğrulama yapılmış sayılmıyor; canlı Cloudflare yayını ayrıca kontrol edilmeli.


## 2026-12-13 — Resmî sosyal medya bağlantıları
- Kullanıcının verdiği hesaplar siteye eklendi: Instagram https://www.instagram.com/ochrefoundry/ (paylaşılan takip parametresi çıkarıldı), TikTok https://www.tiktok.com/@soire_e0 ve X https://x.com/OchreFoundryDev.
- Topluluk/destek bölümündeki eski “sosyal kanal henüz yayımlanmadı” metni kaldırıldı; resmî sosyal medya kartı ve erişilebilir dış bağlantılar eklendi. Aynı üç hesap footer alanında da sunuluyor.
- Türkçe/İngilizce topluluk metinleri güncellendi. Bağlantılar yeni sekmede açılır ve noopener/noreferrer kullanır. YouTube, Discord veya Facebook hesabı uydurulmadı.
- Kaynak commit'i [skip ci] ile kaydedildi; manuel workflow/pipeline başlatılmadı. Canlı yayın ve gerçek cihaz görsel QA ayrıca doğrulanmalı.

- Threads hesabı kullanıcı tarafından sağlandı ve topluluk kartı ile footer bağlantılarına eklendi: https://www.threads.com/@ochrefoundry.

\n\n## 2026-12-13 — Özgün sanat yönetimi ve Ulukayın sahnesi
- Kullanıcı geri bildirimi üzerine üst üste eklenmiş parlak/animasyonlu tema katmanları yerine tek bir son sanat yönetimi dosyası eklendi: `site/assets/kokvara-oath-art-direction.css`. Hero, dünya bilgi şeridi, mitoloji/karakter/lore, hikâye, indirme, medya, SSS, sosyal alanlar ve atlas için ayrı yüzey davranışları tanımlandı; ortak kart şablonu, cam efekti, aşırı gölge/parıltı ve buton parlama animasyonu azaltıldı.
- Hero artık gerçekten `kokvara-hero-landscape.svg` dosyasını kullanıyor. SVG, asimetrik dalları, gövde dokusu, toprağa yayılan kökleri, katmanlı bozkır sırtları ve ufuk ışığıyla özgün Ulukayın sahnesi olarak yeniden çizildi. Eski `veyrath-menu-backdrop.svg` hero arka planından çıkarıldı; teknik dosya adı korunabilir.
- Mobil yerleşim, 44px+ etkileşim hedefleri, mevcut TR/EN, release feed, menü, lightbox, atlas seçimi ve reduced-motion davranışı korunacak şekilde tasarlandı. Kaynak commitleri [skip ci]; manuel workflow/pipeline başlatılmadı.
- Kaynak değişikliği tamamlandı; gerçek tarayıcı ekran görüntüsü/cihaz görsel QA henüz yapılmadı ve Cloudflare canlı dağıtımı ayrıca doğrulanmalı.


## 2026-12-13 — Ulukayın, medya galerisi ve topluluk alanı düzeltmeleri
- Hero başlığının arkasındaki eski illüstrasyon kaldırıldı; KOKVARA OATH adı artık yapay ağaç/kapı görseli üstünde değil, sade ve kontrollü karanlık zemin üzerinde duruyor.
- Dünya atlasındaki böcek/şema hissi veren geometrik çizim kaldırıldı. Kaynaklarda anlatılan dokuz ana dallı Ulukayın fikrinden hareketle tek gövdeli, dokuz belirgin ana dallı ve toprağın altına yayılan köklü özgün SVG (site/assets/ulukayin-nine-branches.svg) eklendi. Dokuz seçim noktası artık sayılarla değil, dalların uçlarındaki sembollerle gösteriliyor; seçim metni de numaralı bölge başlıkları kullanmıyor.
- Atlas seçim panelinin yüzeyi, hizası ve dal seçim düğmeleri yenilendi. TR/EN metinleri ve etkileşimli seçim davranışı korundu.
- “Bozkırdan izler” galerisindeki yapay ağaç görseli kaldırıldı. Üç eşit ve dolu panel kullanılıyor: Orta Asya bozkırına ait gerçek fotoğraf referansı, özgün taş/bronzu ana menü sahnesi (kokvara-main-menu-stage.svg) ve tek ana karakter Alp'i gösteren sahne konsepti (kokvara-alp-stage.svg). Bu görseller oynanış ekran görüntüsü olarak sunulmuyor.
- Gök, yeryüzü ve yeraltı mitoloji kartlarına Unsplash fotoğrafları eklendi; her fotoğrafta fotoğrafçı ve kaynak sayfası bağlantısı bulunuyor. Fotoğraflar dekoratif/temsili referanslardır, oyunun gerçek ortam görüntüsü değildir.
- Sosyal medya harf rozetleri kaldırıldı; Instagram, TikTok, X ve Threads için Simple Icons CDN üzerinden gerçek marka işaretleri eklendi. Resmî hesap URL'leri ve kullanıcı adları korundu.
- Yardım merkezi kartı iki somut bilgi rotasına dönüştürüldü: SSS ve resmî sürüm/indirme kayıtları. Destek kanalı henüz açılmadığı bilgisi korunuyor.
- Galeri, mitoloji fotoğrafları, sosyal medya ve destek kartları için yeni responsive sanat yönetimi katmanı site/assets/kokvara-oath-detail.css eklendi. Mobil tek sütun düzeni, 44px+ dokunma hedefleri ve reduced-motion desteği korundu.
- HTML head içindeki bozuk literal backslash-n stylesheet ayıracı düzeltildi. Kaynak seviyesinde kontroller: dokuz ana dal, üç mitoloji fotoğrafı, üç galeri paneli, dört sosyal marka ikonu, iki destek rotası, numarasız atlas seçimleri ve gerekli dosya referansları doğrulandı.
- Tüm değişiklik commit'leri [skip ci] ile kaydedildi. Cloudflare Pages yayını tetiklenmedi; gerçek tarayıcı ekran görüntüsü/cihaz QA bu oturumda kullanılamadığından canlı görsel doğrulama yapılmış sayılmıyor.

## 2026-12-13 — Nine-root atlas, mythic reference photography and gallery revision
- Re-read the game repository's PROJECT_MEMORY.md, recent commits and narrative/world design records before editing the site. Canonical correction: the world tree is one Ulukayın with nine major roots extending beneath the continent; the public atlas must not describe nine branches.
- Replaced the old atlas artwork with site/assets/kokvara-ulukayin-roots.svg: one mature, organic tree crown and trunk above ground, with nine visibly separate principal roots below the soil line. The old numbered/rune-like clickable dots were removed.
- Rebuilt the atlas region selector as text cards with actual region names and concise descriptions. Confirmed regions currently documented in the story canon: Kül Bozkırı (southwest open steppe), Ak Dağlar (northern high passes), Kara Irmak (eastern river valley), and Ulukayın (central world-tree basin). The remaining five cards explicitly say their names and geography are still in design; no speculative region names or biomes were invented. Sakin Oba is identified as the separate safe prologue area, not a ninth region.
- Reworked the gallery. Removed the generic steppe stock photo and replaced it with a designed “Bozkır fotoğrafları yakında eklenecek” placeholder. Reworked kokvara-main-menu-stage.svg into an asymmetrical steppe stone-pass scene with a single bronze fire bowl and weathered steles; reworked kokvara-alp-stage.svg into a single young warrior concept with layered steppe clothing, bow and sword. Both remain clearly labeled as concepts, not gameplay screenshots.
- Replaced the three generic mythology card photos with sourced Wikimedia Commons references: Bilge Tonyukuk Orkhon inscription (Vezirtonyukuk, CC BY-SA 4.0) for the Tengri/sky context; Altai River (Sapsan481, CC BY 4.0) for landscape/life context; and the Khakassia kurgan (Evgeniya Soldatova, CC BY 4.0) as a steppe burial-structure reference for the underworld card. Each card links to the source page and shows author/license. A note explicitly states that these are historical/geographic references, not literal depictions of Tengri, Umay or Erlik.
- Updated TR/EN localization and region-selection behavior. All nine atlas cards have readable labels; selecting one of the four established regions displays its current geography/context, while the five pending slots explain that their canon is not approved yet.
- Removed obsolete branch-node CSS and fixed literal backslash-n sequences in the detail stylesheet. Source audit confirmed nine root paths, no old branch art referenced by the atlas, three sourced myth images, a coming-soon steppe photo slot, two revised concept images, and bilingual region descriptions.
- Commits were saved with [skip ci]. No Cloudflare Pages deployment, GitHub Actions workflow, APK build or public release was triggered. Real browser screenshot/device QA was not available in this session, so visual browser QA remains unverified.
- Final photo-layering correction: the three mythology reference photographs now sit above the card surface with a controlled lower fade, and photographer/license captions remain above the image blend. Source verified; browser-rendered screenshot QA remains unavailable.


## 2026-12-13 — KOKVARA OATH hero background integration
- Located the owner-provided artwork at `soireeio/Veyrath/assets/kokvara-hero-background.webp` in the game repository and copied its bytes into the website repository under `site/assets/kokvara-hero-background.png`.
- Verified the file signature: the payload is PNG (starts with the PNG signature), despite its original `.webp` filename. Used the truthful `.png` extension on the website to avoid MIME/decoder mismatch; did not modify or delete the original game-repository file.
- Added the image as the final hero background layer with a strong left-side dark gradient to preserve KOKVARA OATH title legibility, plus a mobile crop adjustment. Existing typography and content remain unchanged.
- Source commit uses `[skip ci]`; no Cloudflare Pages deployment or GitHub Actions workflow was triggered. Browser screenshot/device visual QA remains unverified in this environment.


## 2026-12-14 — Ulukayın atlasında fotoğraf ve kök seçimi
- “DÜNYANIN KÖKLERİ” atlasındaki eski özgün SVG ağaç görseli kaldırıldı; Türk dünya ağacı/Ulukayın olarak yayımlanmış modern görsel referansı eklendi (Khan’s Den, X gönderisi: https://x.com/EmreKhansDen/status/1915866146403979727). Görsel kaynağı açık bağlantıyla belirtiliyor.
- Fotoğrafın alt bölümüne dokuz ayrı SVG kök ışık yolu bindirildi. Atlasın dokuz bölgesinden biri seçildiğinde yalnızca eşleşen kök sıcak bronz ışıkla parlar ve yumuşak nabız animasyonu gösterir; diğer kökler sönük kalır.
- Mevcut bölge isimleri/açıklamaları, TR/EN metin sistemi, erişilebilir bölge düğmeleri ve Sakin Oba ayrımı korundu. Kök seçimi mevcut atlas seçim olayına bağlandı; yeni bölge veya coğrafya uydurulmadı.
- CSS mobil kırılımlar ve prefers-reduced-motion için düzenlendi. Kaynak commitleri [skip ci]; GitHub Actions/Cloudflare Pages manuel workflow başlatılmadı.
- Kaynak kodu güncellendi. Bu oturumda tarayıcı ekran görüntüsü alma aracı bulunmadığından canlı görsel QA yapılmış sayılmıyor; görselin dış kaynaktan yüklenmesi ve kök hizaları yayın üzerinde ayrıca kontrol edilmeli.


## 2026-12-14 — Site yatay taşma düzeltmesi
- Kullanıcının masaüstünde sağ kenarda siyah boşluk ve mobilde tek bir kartın viewport dışına taşması raporu üzerine CSS viewport containment düzeltmesi eklendi.
- `html`/`body` genişliği viewport ile sınırlandı ve yatay taşmayı sayfa düzeyinde `overflow-x: clip` ile engellendi (scroll container oluşturan `hidden` tercih edilmedi).
- Mobil kırılımda atlas, kart/grid, sosyal bağlantı, geçmiş, roadmap ve galeri grid çocuklarına `min-width:0`/`max-width:100%` uygulandı; uzun metinlerin kutuyu genişletmesi engellendi.
- Yalnızca CSS ve SITE_MEMORY.md değişti. Commitler [skip ci]; GitHub Actions/Cloudflare Pages deploy başlatılmadı. Tarayıcı screenshot/gerçek cihaz QA aracı bu oturumda mevcut değil; canlı görünüm teyidi yapılmadı.


## 2026-12-14 — Ulukayın fotoğrafındaki yapay ışık çizgilerinin kaldırılması
- Kullanıcı geri bildirimiyle atlas fotoğrafına bindirilen dokuz SVG ışık yolu incelendi. Yolların hepsinin gövdenin aynı merkez noktasından başlayıp görselin altına uzanması, fotoğraftaki gerçek köklerle örtüşmeyen yapay bir aşağı akış etkisi oluşturuyordu.
- SVG kök overlay'i, nabız/parlama CSS animasyonları ve bölge seçimine bağlı ışık sınıfı kaldırıldı. Ulukayın fotoğrafı artık yapay ışık çizgileri olmadan gösteriliyor.
- Dokuz bölgenin seçim düğmeleri, aktif durumları ve açıklama paneli korundu. Kaynak değişiklikleri [skip ci] ile kaydedilecek; manuel workflow/deploy başlatılmayacak. Tarayıcı ekran görüntüsü aracı bu oturumda bulunmadığından görsel QA yapılmış sayılmıyor.

## 2026-12-16 — Ochre Foundry sosyal bağlantılarına YouTube eklendi
- Kullanıcının verdiği resmî YouTube adresi `https://www.youtube.com/@ochrefoundryy`, mevcut topluluk bölümündeki Ochre Foundry sosyal bağlantıları arasına eklendi.
- YouTube bağlantısı mevcut Simple Icons görsel dili, erişilebilir aria-label, yeni sekme ve `noopener noreferrer` güvenlik davranışıyla diğer sosyal kartlarla aynı biçimde sunuluyor.
- Aynı YouTube bağlantısı footer sosyal bağlantılarına da eklendi. Instagram, TikTok (`@soire_e0`), X ve Threads bağlantıları değiştirilmedi.
- Discord profilindeki Website alanı için doğrudan sosyal bağlantı bölümüne giden adres: `https://kokvara-oath.pages.dev/#community`. Böylece profil açıklamasına uzun URL listesi yazmak gerekmiyor.
- Site kaynakları tek bir `[skip ci]` commit'iyle güncellendi. GitHub Actions workflow'u veya manuel deploy başlatılmadı; Cloudflare Pages canlı yayını ve gerçek cihaz ekran görüntüsü bu değişiklikte ayrıca doğrulanmadı.


## 2026-12-28 — Ortak PC/Android güncelleme manifesti v1
- Kullanıcının talebiyle mevcut `Veyrath-Web` deposu kullanılarak ortak güncelleme altyapısının ilk sözleşmesi eklendi; yeni depo oluşturulmadı.
- Statik manifest: `site/data/update-manifest.json` (Cloudflare Pages yolu: `/data/update-manifest.json`). Ürün kimliği `kokvara-oath`; kararlı kanal, Windows x64 ve Android ARM64 platform alanları tanımlandı. Henüz doğrulanmış herkese açık paket bulunmadığından sürüm ve asset alanları bilinçli olarak boş/null bırakıldı.
- `docs/UPDATE_SYSTEM_V1.md`, Windows staging/hash/rollback akışını, Android Package Installer/Play Store sınırlarını, delta paket koşullarını ve üretim öncesi Ed25519 imza kapısını tanımlar.
- `site/data/releases.json` içindeki eski `Veyrath` ürün etiketi KOKVARA OATH olarak düzeltildi. Mevcut GitHub Releases tabanlı web indirme akışı korunuyor.
- **Durum: DEVAM EDİYOR.** Bu commit bir launcher veya Android otomatik kurulum istemcisi değildir. Windows launcher, manifest imza üretimi/doğrulaması, release paketleme, istemci entegrasyonu ve PC/Android runtime testleri bekliyor.
- Kaynak değişiklikleri `[skip ci]` ile kaydedildi. GitHub Actions, APK build, release veya Cloudflare deploy başlatılmadı. Canlı endpoint/HTTP cache ve cihaz doğrulaması yapılmadı.


## 2026-12-28 — Windows Ochre Launcher ilk kaynak prototipi

- Her iki deponun proje belleği ve son commitleri okundu. Oyun deposundaki son çalışmalar Kara Arvış V5 dokümantasyonuydu; launcher web deposunda geliştiriliyor.
- `launcher/windows/` altında .NET 8 WPF Windows x64 launcher, platformdan bağımsız Core güncelleme kütüphanesi ve xUnit test projesi eklendi.
- Çekirdek: HTTPS manifest alma, Ed25519 detached signature doğrulama, ürün/şema/platform kontrolleri, sürüm karşılaştırma, ZIP boyut/SHA-256 kontrolü, güvenli ZIP çıkarma ve staging/backup klasör değişimi.
- Arayüz: kurulum klasörü seçimi, güncelleme denetimi, tam paket kurulum ve oyunu başlatma kabuğu.
- **Fail-closed:** Ed25519 açık anahtarı henüz oluşturulup launcher'a gömülmedi; imza yokken indirme/kurulum çalışmaz. Gerçek Godot Windows export EXE adı doğrulanmadı; manifest `entryExecutable` null bırakıldı. Mevcut kaynak üretimden oyun indiremez/kuramaz.
- İlk prototip yalnızca tam ZIP paketini destekler; delta paketleri, arka plan güncellemesi, launcher self-update, Android istemcisi ve oyun açılış sağlık kontrolü henüz yoktur.
- Ortamda .NET SDK bulunmadığından `dotnet test` ve Windows build çalıştırılamadı. Kaynak/testler commit edildi; compile/runtime doğrulaması yapılmış sayılmaz.
- Kaynak commiti `bcd8122c4bd331edec88d6444b7acdd8a4cf9cd5` (`[skip ci]`) ile oluşturuldu. .NET SDK bulunmadığından derleme/test çalıştırılamadı; Actions/Cloudflare deploy/APK/release başlatılmadı.


## 2026-12-28 — Windows launcher ilk açılış doğrulaması ve rollback
- `launcher/windows/src/KokvaraLauncher.Core/UpdateEngine.cs` kurulum state'ine önceki sürüm yedek adını ekler. Yeni sürümün ilk oyun oturumu kapandığında launcher kullanıcıdan sağlık onayı alır; onay eski yedeği siler, başarısızlıkta önceki kurulum geri yüklenir. Yedek yolu yalnızca aynı kurulum üst dizinindeki `.kokvara-backup-*` klasörleriyle sınırlandırılır.
- `ManifestRulesTests.cs` içine rollback, sağlıklı sürüm onayı/yedek temizliği ve geçersiz paket durumunda eski kurulumun korunması testleri eklendi. Bu testler kaynak olarak yazıldı; .NET SDK bulunmadığından çalıştırılmadı.
- Oyun deposu `soireeio/Kokvara-Oath` commit `71b1bd20f089bb6aa536bab0638eee1e088893e5` ile Godot 4.3 Windows Desktop x86_64 export preset'i aldı; beklenen çıktı `build/KokvaraOath.exe`. Gerçek Godot export ve Windows runtime QA henüz yapılmadı; bu yüzden update manifest `entryExecutable` ve asset alanları null kalıyor.
- Ed25519 özel anahtar henüz oluşturulmadı/secret olarak kurulmadı. Özel anahtar repoya yazılmayacak; launcher fail-closed kalıyor. Bu oturumda GitHub Actions secret yönetim aracı bulunmadığından secret otomatik kurulmadı.
- Kaynak değişiklikleri [skip ci] ile kaydedildi. Actions, Cloudflare deploy, APK veya release başlatılmadı. .NET compile/test ve gerçek Windows export doğrulaması **BEKLİYOR**.

- 2026-12-28 ek kontrol: rollback testindeki nullable uyarısı TreatWarningsAsErrors ile uyumlu olacak şekilde düzeltildi. Son test kaynağı commit'i `ad8f1aa43391aa7d143af70446b019aab46a0d71`; .NET derleme/testi yine çalıştırılmadı.


## 2026-12-28 — Windows build validation hazırlığı
- Godot 4.3 Windows preset'inde `binary_format/embed_pck=false` yapıldı. Windows EXE ve `.pck` ayrı üretilir; dağıtım ZIP'inin köküne birlikte konur. Bu, ileride Authenticode kod imzası uygulanabilmesini sağlar; Godot belgeleri gömülü PCK'nin imzalamayı bozabileceğini ve AV yanlış pozitifleri oluşturabileceğini belirtiyor.
- `.github/workflows/windows-launcher-validation.yml` eklendi. Yalnızca `workflow_dispatch`; Windows Server 2022 üzerinde Godot 4.3 export template kurulumu, oyun Windows x64 export, EXE+PCK ZIP/hash özeti, launcher xUnit testleri ve self-contained win-x64 publish adımlarını tanımlar.
- Workflow hiçbir artifact yüklemez, GitHub Release veya Pages deploy oluşturmaz, manifesti değiştirmez. Bu oturumda workflow çalıştırılmadı. .NET/Godot gerçek build/test sonuçları hâlâ **BEKLİYOR**; kullanıcı açıkça `PİPELİNE BAŞLAT` demeden çalıştırılmayacak.
- Manifest Windows asset/entryExecutable ve stable latestVersion null; Ed25519 yayın özel anahtarı henüz güvenli secret olarak kurulmadı. Public yayın kapalı kalır.

- 2026-12-28 otomatik platform olayı: manuel launcher workflow'u tetiklenmedi; ancak GitHub API, `dynamic/pages/pages-build-deployment` adlı GitHub Pages sistem workflow'unun `ba7fecab9eb959febb51265590b96613c5b5cecf` commit'i için otomatik başladığını gösterdi (run `52311215854`, event `dynamic`). İnceleme anında Jekyll build başarılı, sistemin artifact upload adımı sürüyordu. Bu, yeni `windows-launcher-validation.yml` workflow'u değildir ve tarafımızdan dispatch edilmedi. [skip ci] etiketi bu sistem Pages run'ını engellemedi; GitHub Pages ayarlarının/otomatik dağıtım entegrasyonunun ayrıca incelenmesi gerekiyor. Run sonucu henüz kesinleşmedi.

## 2026-12-28 — Ochre Foundry 60/30/10 renk sistemi
- Kullanıcının isteğiyle KOKVARA OATH portalına ayrı ve son yüklenen tema katmanı `site/assets/ochre-foundry-60-30-10.css` eklendi. Palet: %60 kömür siyahı `#0B0B0C`, %30 kemik/nötr yüzeyler `#E8E2D6` ve koyu nötr tonlar, %10 sınırlı okra-turuncu `#C66A32` / açık vurgu `#E18A55`.
- Turuncu; birincil CTA, seçili/odak durumları, küçük ayraçlar ve ilerleme göstergesi gibi vurgu noktalarıyla sınırlandırıldı. Panel ve kartlar kömür/nötr yüzeylerde tutuldu; mevcut logo, hero görseli, içerik, TR/EN sistemi, indirme/release akışı, mobil menü ve Pages çıktı yolu korunuyor.
- `site/index.html` içine yeni tema dosyası mevcut CSS katmanlarının sonuna eklendi; tarayıcı tema rengi de `#0B0B0C` olarak güncellendi.
- Kaynak commitleri: `d7ba79b44333de326e27f773c98e4835d0a32d18` (tema dosyası), `53d7cfd180f923c40c191fc4b656fb7a3d42eef7` (tema bağlantısı), ikisi de `[skip ci]`. GitHub Actions veya Cloudflare deploy başlatılmadı. Bu ortamda tarayıcı ekran görüntüsü/gerçek cihaz görsel QA aracı bulunmadığından canlı görünüm doğrulanmış sayılmıyor; CSS ve HTML kaynak bağlantısı kontrol edilmeli.


## 2026-12-28 — Corporate portal migration staging
- The current main branch was re-read before migration. It contains the live KOKVARA OATH landing page, release/update manifest and Windows launcher work; it must not be overwritten by a wholesale merge of the diverged `ochre-platform-desktop` branch (173 commits ahead / 26 behind at inspection).
- Created a clean migration branch from the current main head, then staged only the corporate website surfaces: Ochre Foundry bilingual homepage, public game catalogue, founder page, Ochre ID account route, player platform route/PWA files, studio identity assets, robots and sitemap.
- Preserved the latest main-branch KOKVARA OATH homepage as `/games/kokvara-oath/`, adapting its asset paths and canonical metadata to the new route. The game release/update manifest and existing game assets remain in place.
- Kept the current KOKVARA OATH 60/30/10 stylesheet unchanged. The corporate homepage/catalogue use a separate `ochre-studio-identity.css` layer to avoid regressions to the game page.
- Intended Wrangler Pages project name is `ochre-foundry`; the separate Cloudflare Pages project, custom domain and production routing are not yet verified. The migration branch is not merged or deployed. Existing `veyrath-web` / `kokvara-oath.pages.dev` production remains untouched.
- Supabase magic-link redirect allowlist and real sign-in test remain pending. Godot shared cloud saves remain rollout-disabled until RPC/client verification. Friends, achievements, leaderboards and store purchase verification are not to be advertised as live.
- No GitHub Actions workflow, build, APK, release or Cloudflare deployment was started. Source-level checks only; browser/mobile screenshot QA remains pending.

## 2026-12-28 — Ochre ID redirect-domain correction
- User confirmed the live corporate site origin is `https://ochre-foundry.pages.dev/`. Use this as the canonical current Pages origin in all new portal work; do not use the historical `ochrefoundry.pages.dev` spelling.
- Updated `site/assets/ochre-id.js`: when Supabase rejects a magic-link redirect, the Turkish and English error messages now display the exact `redirectTo` URL generated from the current page origin, rather than hardcoding the obsolete hostname.
- Commit: `4d315b96e7c6ae776440dd708a0bfe42e1df3372` (`[skip ci]`). No workflow, build, Pages deployment, database migration or release was started.
- Supabase project `uwzkkwzchgqrbhpgaott` is active and its existing public profile/game-network tables have RLS enabled. However, the available Supabase connector has no Auth URL-configuration read/write action. The production Site URL and Redirect URLs allowlist (at minimum `https://ochre-foundry.pages.dev/account/`; also the desktop callback URI if desktop email sign-in is intended) remain unverified/unmodified. Do not claim live magic-link authentication is fixed until that dashboard configuration and a real email round-trip are tested.
- Live browser inspection of `https://ochre-foundry.pages.dev/` was unavailable in this session. The source-level correction is verified; production deployment and real sign-in remain unverified.

## 2026-12-28 — Confirmed Pages origin alignment
- The user confirmed `https://ochre-foundry.pages.dev/` as the live Ochre Foundry corporate website. Updated canonical URLs, Open Graph/social image URLs and structured-data URLs in the homepage, KOKVARA OATH page, games catalogue, founder page and 404 page; updated `robots.txt` and `sitemap.xml` to the confirmed origin.
- Updated `site/assets/ochre-id.js` so redirect-allowlist errors display the actual current-origin `/account/` redirect URL. This removes the stale hostname from user-facing auth guidance.
- Source verification after writes: all seven public metadata/SEO files contain the new origin and no longer contain `https://ochrefoundry.pages.dev`; Ochre ID JS no longer hardcodes the obsolete host. `main` remains unchanged; migration branch is ahead of main and has no behind commits at this verification point.
- Supabase Auth Site URL / Redirect URLs settings are still not verified or changed: available Supabase actions expose project/database operations and documentation, but no Auth URL-configuration action. Required production redirect: `https://ochre-foundry.pages.dev/account/`. If Tauri desktop magic-link login is enabled, the custom callback `com.ochrefoundry.platform://auth/callback` must also be allowed. A real email round-trip is still required before declaring login operational.
- Live URL browser inspection failed in this session; do not represent source updates as deployed or visually verified. No manual workflow, build, release, APK or deliberate deployment was started.


## 2026-12-28 — Supabase Ochre ID redirect allowlist user confirmation
- User reports adding `https://ochre-foundry.pages.dev/account/` to Supabase Auth Redirect URLs. Site URL remains `https://ochre-foundry.pages.dev/`; the user reported the dashboard showed three existing redirect entries before adding this URL. No existing callback entries were removed.
- The Supabase connector can confirm the project is `ACTIVE_HEALTHY`, but exposes no Auth URL-configuration read action; therefore the saved allowlist value is user-reported and not independently verified through the API.
- Source inspection on `corporate-portal-migration`: `site/assets/ochre-id.js` calls `signInWithOtp` with `emailRedirectTo: new URL("/account/", window.location.origin)`; session state is then read with `getSession()` and `onAuthStateChange`. The account route and auth source are staged on the migration branch, which is not merged/deployed. Do not claim the live site has this route or that login works until the migration is deployed and a real email round-trip is tested.
- Supabase hosted email templates cannot be read with the available connector; the deployed dashboard template must still be inspected for correct confirmation/magic-link redirect handling (Supabase docs note that custom templates using a supplied redirect may need `{{ .RedirectTo }}` rather than `{{ .SiteURL }}`).
- No login email was triggered, no user email was requested, and no workflow, build, release or Cloudflare deployment was started. Real sign-in round-trip remains pending user authorization and deployment.


## 2026-12-28 — User-authorized pipeline start checked; deployment blocked by missing configured workflow
- User explicitly issued `PİPELİNE BAŞLAT`. Re-read `SITE_MEMORY.md`, latest branch commit and repository state before acting.
- Current migration branch head at inspection: `e285997812aa1f9dbb36acc0607501047cb3f605`. Branch comparison: `corporate-portal-migration` is 16 commits ahead of `main`, 0 behind; staged changes include the Ochre Foundry corporate homepage, games catalogue, founder, account, platform/PWA routes and SEO metadata. `main` remains unchanged.
- Inspected `.github/workflows/`: only `windows-launcher-validation.yml` exists on this branch. It is a manual Windows launcher validation workflow, not a website deployment or Ochre ID pipeline. No website deploy workflow exists to dispatch. The available GitHub connector actions also expose no workflow-dispatch action.
- `wrangler.toml` targets Cloudflare Pages project `ochre-foundry`, output `./site`; however the Pages project/domain routing and branch deployment configuration remain unverified. The repository README explicitly says not to merge/deploy until the separate Pages project and domain routing are verified. No Cloudflare deployment connector/action is installed/available in this session.
- Therefore no unrelated Windows validation was run, no PR was merged, no branch was pushed to `main`, and no Pages deployment was started. This is a blocked deployment, not a failed build. Preserve current production site. Next required operational capability is a verified Cloudflare Pages deployment path/project configuration; after that, deploy the migration branch as a preview first and verify routes before production cutover.

## 2026-12-28 — Implemented isolated Cloudflare preview deployment path
- Added `.github/workflows/deploy-cloudflare-pages-preview.yml` on `corporate-portal-migration` (commit `0d063e1a0477772626628476edb8f22dbc1cd65c`). The manual workflow checks required static routes and Wrangler project/output settings, then deploys `./site` to the existing Pages project `ochre-foundry` using the isolated Pages branch `migration-preview`.
- The workflow is hard-gated to `corporate-portal-migration`; it does not deploy the production branch and does not merge to `main`. It requires GitHub Actions repository secrets `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit permission) and `CLOUDFLARE_ACCOUNT_ID`.
- README documents the one-time secret setup and manual preview run. This replaces the prior dead end of having no web deployment workflow.
- Deployment has NOT yet run: secrets are not readable or writable through the available GitHub connector, and this connector has no workflow-dispatch operation. Once the two secrets exist, the owner must start the workflow from GitHub Actions on `corporate-portal-migration`; resulting preview URL and route/auth behavior still require validation. Production `main` and the live site remain untouched.


## 2026-12-28 — Preview workflow görünürlük düzeltmesi
- Kullanıcı GitHub Actions sayfasında önizleme dağıtım workflow'unu göremedi. Kök neden: `workflow_dispatch` tanımlı dosya yalnızca `corporate-portal-migration` dalındaydı; GitHub manuel çalıştırma için workflow dosyasının varsayılan dalda da bulunmasını gerektirir.
- Aynı izole preview workflow'u `.github/workflows/deploy-cloudflare-pages-preview.yml` yoluyla `main` dalına eklendi (commit `944d23aea0a6841e55ad59729ce99cd075a34ace`). Bu yalnızca manuel çalıştırma girişini görünür kılar; job yalnızca `corporate-portal-migration` dalı seçildiğinde çalışır ve Pages'in `migration-preview` dalına dağıtır. Ana site içeriği, production Pages dalı ve canlı site değiştirilmez.
- Workflow tetikleme işlemi mevcut GitHub bağlantısında desteklenmiyor; kullanıcı Actions sayfasından Run workflow seçmelidir. İki Cloudflare secret kullanıcı tarafından eklendiği bildirildi; secret değerleri okunamaz ve doğrulanamaz. Preview dağıtımı henüz gerçekleşmiş sayılmaz.


## 2026-12-28 — Migration preview deployment completed
- User started the manual preview workflow from `corporate-portal-migration`. GitHub Actions run: `52333654352`; job `161858854631`; result **success**. The job ran on GitHub-hosted `ubuntu-22.04`, checked out commit `78081233947b79a5c95c95cc7ec690e2f426cefc`, passed the static-output/project/output-path checks, and completed the Cloudflare Pages deployment step.
- Wrangler `4.54.0` deployed `./site` to Cloudflare Pages project `ochre-foundry` using the isolated Pages branch `migration-preview`; 51/51 files were accounted for (0 newly uploaded because the 51 files were already present). Deployment version URL: `https://2ef972b8.ochre-foundry.pages.dev`; branch preview URL: `https://migration-preview.ochre-foundry.pages.dev`.
- The workflow is still hard-gated to `corporate-portal-migration`; no merge to `main`, production branch deployment, production DNS change or production cutover occurred. Production site remains untouched by this run.
- Source audit reconfirmed the required static routes and `wrangler.toml` output path. Browser inspection attempts for preview homepage, `/account/`, `/platform/` and `/games/` were unavailable in the inspection environment. Therefore HTTP route behavior, visual/mobile QA and a real Supabase magic-link email round-trip remain **unverified**. Do not describe login or the full migration as production-ready.
- The workflow log contains a non-fatal Node.js 20 deprecation warning for the pinned checkout action; it did not fail the run and has not yet been remediated.
- Next gate: inspect the preview in a real browser/device and complete route, mobile layout, PWA, Ochre ID magic-link and platform-auth checks. Only after those checks and explicit owner approval should production cutover be considered.


## 2026-12-28 — Migration preview source audit and identity cleanup
- Reviewed the user-provided mobile homepage screenshot: the preview homepage loaded and the visible header, Turkish typography, hero copy and CTA fit the captured viewport. The screenshot covers only the first viewport; no claim is made about below-the-fold visual QA.
- Source audit found release links and the release API still pointed to the obsolete `soireeio/Veyrath-Web` repository. Corrected README and Kokvara Oath page release links/API to canonical `soireeio/Kokvara-Oath`.
- Renamed the remaining legacy browser language preference key `veyrath-lang` to `ochre-lang` and the custom event `veyrath:languagechange` to `ochre:languagechange` in the language module, site experience module and Kokvara Oath page so all listeners/dispatchers use one current identity.
- Changes were committed on `corporate-portal-migration` in commits `849c73a`, `0bbf344`, `66f0470`, `b591a62`, and `dd08b26`. They have **not** been deployed to Cloudflare preview yet; the prior successful deployment still serves commit `7808123`. No workflow was started and production remains untouched.
- Next verification gate: run static syntax/consistency checks against the updated branch, then after explicit pipeline authorization redeploy the isolated preview and inspect the remaining sections/routes. Do not request more user screenshots; the user's daily image allowance has been used.


## 2026-12-28 — Homepage asset-reference integrity fix
- Static audit of all seven public HTML routes against the tracked site tree found three broken homepage gallery image paths: `/assets/concept-1.jpg`, `concept-2.jpg`, and `concept-3.jpg` were not present in the deployed asset directory.
- Repointed the three gallery entries to existing, distinct, explicitly conceptual SVG assets: `kokvara-hero-landscape.svg`, `kokvara-alp-stage.svg`, and `kokvara-main-menu-stage.svg`. These are concept illustrations, not represented as gameplay screenshots.
- Commit: `21d31dbe3b23bad0d306185f0f83ccb98e69e07e` on `corporate-portal-migration` ([skip ci]).
- Re-ran local HTML `src`/`href` path integrity checks for homepage, account, platform, games catalogue, Kokvara Oath page, founder page and 404 page against the 51 tracked site files. Result: **0 missing local references**. This is source-tree validation only; browser rendering, image loading, JavaScript runtime, mobile layout below the first viewport, and auth email round-trip remain unverified.
- No workflow or Cloudflare deployment was started. The existing preview still serves the previous deployed commit until the owner explicitly authorizes the manual preview pipeline. Production remains untouched.


## 2026-12-28 — Isolated preview redeployment succeeded (run 52335679064)
- User explicitly authorized the manual preview pipeline with the phrase “PİPELİNE BAŞLAT”. GitHub Actions run `52335679064`, job `161865765622`, completed with overall conclusion **success**.
- Runner: GitHub-hosted `ubuntu-22.04`; checkout branch `corporate-portal-migration`; exact deployed source commit `5db15b7fd49372e432b0060291310b9e2d745a25`.
- Static output verification passed for all required route files and `wrangler.toml` project/output settings. Cloudflare Pages Wrangler `4.54.0` uploaded 4 changed files (47 already uploaded; 51 total) and completed deployment.
- New immutable deployment URL: `https://5eb49e12.ochre-foundry.pages.dev`; branch alias: `https://migration-preview.ochre-foundry.pages.dev`.
- Target was Cloudflare Pages project `ochre-foundry`, branch `migration-preview` only. No production branch, main branch merge, or production cutover occurred.
- Workflow emitted a non-fatal Node.js 20 deprecation warning for pinned `actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683`; deployment nevertheless succeeded. This warning remains open for future maintenance.
- Deployment success proves the Pages upload/deploy operation, not browser visual QA or runtime/auth correctness. Mobile sections beyond the first viewport, JS behavior, PWA, and Supabase magic-link round-trip remain unverified. User has exhausted daily screenshot allowance; do not request more screenshots.


## 2026-12-28 — Ochre Foundry portal and Ochre ID completion pass
- Re-read the full site memory and current migration branch before implementation. Current branch head before this pass: `0c466073e9903f877154d3d19157b1850633f9f0`; current live production `main` was not modified.
- Expanded the public games catalogue with a clear studio slate section and a direct Ochre Passport handoff. KOKVARA OATH remains the only named/confirmed game in the public catalogue; no fictional titles, release dates or download availability were invented. Added a direct “all games” CTA from the homepage's featured game section.
- Expanded Ochre ID account controls: password reset email flow, email-change verification request, explicit local-only sign-out, revocation of other refresh sessions, copyable OCH player ID, per-save deletion, read-only display of server-verified Steam/Google Play links, and user-initiated JSON export of accessible account data.
- Preserved the server-verification boundary for Steam/Google Play linking and store purchases: the browser cannot create platform-account links or write entitlements. No service-role key or secret was added to client code.
- Existing database tables and RLS policies were inspected. All `ochre_*` tables use RLS. The platform-account table permits owner reads only; platform-link writes remain server-only. The `ochre_player_stats` object is a view scoped by `auth.uid()`.
- Supabase Auth docs checked for password reset, email update and sign-out scopes. Production auth configuration, MFA, and live email round-trips remain subject to a real browser test; this source commit does not claim them verified.
- Static source validation is required before considering preview deployment. No Actions workflow, build, APK, release or Cloudflare deployment was started. Production `main` and the live site remain unchanged.


## 2026-12-28 — Portal source QA and account-flow correction
- Follow-up source review found and corrected a missing Promise.all destructuring binding for the connected-platform query. Final account JS now binds `platformAccountsResult` before checking errors/rendering the connected accounts list. Commit: `1bae9899f723cacaa2d826e0b7604438b9fec00f`.
- Password recovery initialization race was fixed: the account dashboard no longer hides the recovery form while the PASSWORD_RECOVERY session is being initialized. Commit: `71f230e0730c8dbb39e51b2891a623c9d7b2fafc`.
- Final static checks on the migration branch: account JS parses successfully; 59 account-page IDs are unique; all account JS ID selectors resolve; password reset, email change, local sign-out, other-session revocation, data export, platform-account query and cloud-save deletion hooks are present. Seven public HTML routes were checked against the tracked tree; **0 broken local references**.
- Database read verification confirmed the catalog contains `kokvara-oath` with `in_development` status and `pc` / `android` platforms. No catalog seed write was needed.
- Existing Supabase Security Advisor still reports leaked-password protection disabled. No Auth project configuration write action is available in the connected tool set, so this setting was not changed. MFA enrollment, account deletion, live email change/reset round-trips and browser/mobile QA remain unverified.
- Current migration branch head after this pass is recorded by the latest commit. No Actions workflow, Cloudflare deployment, merge to `main`, release or production change was started.


## 2026-12-28 — Final branch state after portal work
- Final source branch head at closeout: `c1d61ba4d6f891e396b9c407053ac6efe388a987`.
- GitHub compare against `main`: migration branch is 35 commits ahead and 2 commits behind. The two main-only commits are `944d23a` and `1e5b270`; the preview workflow file is byte-identical on both branches. The remaining difference includes the separately updated site memory. No automatic merge/rebase was attempted.
- Current successful preview deployment still points to the earlier source commit `5db15b7fd49372e432b0060291310b9e2d745a25`; this final portal/account work has not yet been redeployed to preview. The live production branch `main` remains at `1e5b270466adeff61503acf2840f164db1af77df` and was not changed by this task.
- The final changes are source-committed on `corporate-portal-migration`; publishing them requires the explicitly gated manual preview workflow, followed by browser/auth QA and a separate production cutover decision.

## 2026-12-28 — Ochre Launcher portal page and startup update check
- Added public `/launcher/` page to the corporate portal, linked from the studio homepage, games catalogue and player hub. The KOKVARA OATH download section now links to the launcher page and accurately states that the launcher/game packages are not yet publicly released.
- The page documents the Windows launcher update architecture (startup manifest check, Ed25519 signed-manifest verification, package size/SHA-256 validation, staged installation and rollback) and Android's store-managed update path. It does not expose fake download links or claim the update system is production-ready.
- Windows launcher source now checks the canonical corporate portal manifest on startup: `https://ochre-foundry.pages.dev/data/update-manifest.json`. The manual check action remains available. Until the owner-controlled Ed25519 public/private key pair is installed and a signed package is released, the launcher stays fail-closed and does not download/install.
- Updated update-system documentation and Windows launcher README to use the renamed portal repository and canonical manifest endpoint. Legacy repository/file names remain only where they are immutable historical paths.
- Website static route and asset checks, HTML/JS syntax checks, launcher .NET tests/build, real Windows runtime, Android store release and signed update round-trip are still pending. No workflow, release, build, Cloudflare deploy, or production cutover was started.


## 2026-12-28 — Ochre ID MFA implementation and database enforcement
- Added optional TOTP authenticator enrollment to `/account/`: QR setup, manual secret fallback, six-digit code verification, factor status, and factor removal. Login checks Supabase Auth's authenticator assurance level and challenges verified TOTP factors before showing the player dashboard. Unsupported/failed factor states remain blocked and expose a safe sign-out path.
- Added restrictive RLS policy `require_aal2_for_mfa_enabled_users` to eight player-data tables: `ochre_profiles`, `ochre_cloud_saves`, `ochre_entitlements`, `ochre_friends`, `ochre_game_sessions`, `ochre_platform_accounts`, `ochre_user_achievements`, and legacy `veyrath_player_characters`. Accounts with a verified TOTP factor must use AAL2 for data access; users without MFA retain normal AAL1 access. Existing ownership/permissive policies remain in force.
- Applied Supabase migration `20261228171314_enforce_opt_in_mfa_on_player_data` to project `uwzkkwzchgqrbhpgaott`; confirmed eight restrictive policies exist with both USING and WITH CHECK. The `ochre_player_stats` view already has `security_invoker=true`, so the underlying table policies apply.
- Added matching SQL migration source at `supabase/migrations/20261228171314_enforce_opt_in_mfa_on_player_data.sql` and README documentation.
- Supabase Security Advisor still reports leaked-password protection disabled; this Auth dashboard setting cannot be changed with the available connected actions. Browser MFA enrollment/login round-trip and RLS behavior with real AAL1/AAL2 user sessions remain to be exercised. No user credentials or MFA secret were accessed.


## 2026-12-28 — Portal, launcher and MFA static verification
- Final portal route scan covered 8 pages: studio home, games catalogue, KOKVARA OATH game page, Ochre ID account, player hub, founder, launcher and 404. All local href/src references resolve to tracked files: **0 broken local references**.
- Ochre ID JavaScript and the new launcher-page inline JavaScript both parse successfully. Account page has unique DOM IDs and every ID selector referenced by the account script resolves.
- Launcher page is linked from studio home, games catalogue and player hub; KOKVARA OATH download section links to the launcher page. Sitemap includes `/launcher/`. The manifest remains intentionally unpublished: stable version, Windows package, Android package and hashes remain null; no download is advertised.
- Windows launcher now automatically checks the canonical portal manifest at startup and retains manual checking. The source still fails closed until an owner-controlled Ed25519 signing key and signed release package are configured. The launcher .NET build/tests and Godot Windows export have not been run because the user has not issued `PİPELİNE BAŞLAT`.
- MFA follow-up: unsupported/failed factor states now block the account dashboard while retaining a sign-out action; incomplete unverified TOTP enrollments are cleaned before a new enrollment; removing an authenticator starts a fresh AAL2 challenge when needed.
- Remaining verification gates: real browser/mobile visual QA, live email magic-link/password-reset/email-change round trips, real TOTP enrollment/login and AAL1/AAL2 RLS integration tests, Windows launcher build/tests, Godot Windows export, Android store release and signed manifest/package round-trip. Supabase Security Advisor still reports leaked-password protection disabled; the available integration cannot change this Auth setting.
- No Actions workflow, pipeline, release, package build, Cloudflare preview deployment, merge to `main`, or production cutover was started. Production `main` remains unchanged.


## 2026-12-28 — MFA assurance recheck and release-source alignment
- Moved the AAL check ahead of the cached-user early return in Ochre ID. Every auth-state refresh now rechecks the session assurance level before the player dashboard can remain visible; this prevents a stale cached dashboard from bypassing an expired/changed AAL2 session.
- Aligned the update-system docs with the actual public release feed: game ZIP/APK release assets are published from `soireeio/Kokvara-Oath`; the corporate portal repo hosts the website, signed manifest and launcher sources. Added the `/launcher/` route to the README route list.
- Supabase's current official MFA guide confirms the exact opt-in restrictive RLS pattern used in the migration: verified factors require AAL2; users without verified factors retain AAL1/AAL2. <https://supabase.com/docs/guides/auth/auth-mfa>


## 2026-12-28 — Draft migration PR staged
- Opened draft pull request #6: https://github.com/soireeio/ochre-foundry-portal/pull/6
- PR head: `5cb1c129c27685bb510305981d58ba15d0b0f5ce`; base `main` is `1e5b270466adeff61503acf2840f164db1af77df`. The branch is fully synchronized with main (0 commits behind); GitHub reports the draft PR mergeable. It remains a draft and has not been merged.
- Main branch SHA was rechecked and remains unchanged. No Cloudflare deployment, workflow run, release or production cutover was started.
- Public site and account changes are staged in the PR; launcher updater remains fail-closed until the Ed25519 signing key and real release package exist. The PR must remain unmerged until preview deployment and browser/mobile/auth/update QA are complete.


## 2026-12-28 — Faz 1: tek site / ortak rota mimarisi
- Çalışma dalı: `corporate-portal-migration`. Üretim `main` dalına birleştirme veya Cloudflare deploy yapılmadı; Actions/pipeline başlatılmadı.
- Ochre Foundry global header'ı ortak `site/assets/shared-layout.js` + `shared-layout.css` üzerinden üretilecek şekilde düzenlendi. Oyun alt header'ı yalnızca `/games/kokvara-oath/` altındaki rotalarda görünür; aktif rota bağlantıları işaretlenir. Mobil global menü 768px altında tam ekran açılır; masaüstü CSS hiyerarşisi korunur.
- Root ana sayfadan stüdyo ve stüdyo geliştirme günlüğü bölümleri sırasıyla `/studio/` ve `/devlog/` rotalarına taşındı; bölüm HTML içerikleri kaynaktan aynen alındı. Kurucu, iletişim ve dünyalar alanları korunur.
- KOKVARA OATH tek sayfası, ana sayfa + `/world/`, `/characters/`, `/mythology/`, `/download/` alt rotalarına ayrıldı. Dünya atlası, karakter kartları, mitoloji/yaratık/kutsama içeriği ve indirme/sürüm geçmişi kaynak HTML'den taşındı; metin ve görsellerin içeriği değiştirilmedi.
- `site/assets/games.js` tek oyun veri kaynağıdır. Ana sayfanın Dünyalar vitrin alanı ve `/games/` kataloğu bu kayıtları `games-render.js` ile üretir. İlk kayıt KOKVARA OATH'tır; ileride oyun eklemek için listeye kayıt eklenir.
- Eski hash rotaları `shared-layout.js` içinde istemci yönlendirmesiyle korunur; eski düz rota ve slash'siz adresler `site/_redirects` ile yönlendirilir.
- Ochre ID'nin Supabase Auth/hesap uygulama betiği değiştirilmedi; ortak header, mevcut `#language-toggle` kimliğini kullanır. Bu yalnızca kaynak/DOM entegrasyonudur; canlı e-posta giriş round-trip'i bu fazda çalıştırılmadı.
- Silinen dosya yok. Mevcut CSS, font, görsel asset'ler ve sayfa içerikleri korunmuştur; yalnızca ortak header ve rota yerleşimi için gerekli HTML/JS/CSS yapısı değişmiştir.
- Bekleyen doğrulamalar: tarayıcı konsolu, gerçek mobil viewport ve Supabase e-posta giriş akışı; Cloudflare Pages tek proje/tek deploy ve eski `kokvara-oath.pages.dev` alan adı yönlendirmesi Cloudflare proje/alan adı ayarlarına bağlıdır ve bu oturumda değiştirilemedi.


## 2026-12-28 — Faz 2: ortak tasarım tokenları ve mobil ölçek
- Çalışma dalı: `corporate-portal-migration`; PR #6 açık/taslak olarak korundu. `main` dalına merge, canlıya alma, Actions/pipeline veya Cloudflare deployment yapılmadı.
- Yeni tekil tasarım kaynağı `site/assets/design-tokens.css`: `--bg`, `--surface`, `--text`, `--text-muted`, `--accent`, `--accent-soft`, `--line`, `--font-display`, `--font-body`, `--space-section`, `--radius`. Önceki Ochre/KOKVARA CSS değişkenleri bu tokenlara uyumluluk alias'larıyla bağlandı.
- Token dosyası 14 HTML rotasına eklendi: ana sayfa, oyun kataloğu, KOKVARA OATH ana sayfası ve dört alt sayfası, Ochre ID, platform, launcher, founder, studio, devlog ve 404.
- KOKVARA OATH'ın beş sayfasına `theme-kokvara` body sınıfı eklendi; oyun accent değerleri ayrı override edilebilir.
- Üç buton varyantı tek sistemde tanımlandı: `.btn-primary`, `.btn-secondary`, `.btn-ghost`. Mevcut `.button`, `.btn`, `.catalog-button`, `.launcher-button`, `.founder-button` ve metin aksiyonları geriye uyumlu olarak bu varyantlara eşlendi. Kesik sağ üst köşe, soldan sağa hover dolgusu, ok hareketi, active scale ve focus-visible halkası ortaklaştırıldı.
- Mobil tipografi 600px altında 16–17px gövde / 1.6 satır aralığı, 32–38px h2 ve 44–52px h1 clamp ölçeğine alındı. Bölüm aralıkları mobilde yaklaşık yarıya indirildi; yatay taşma koruması eklendi.
- Ortak hamburger ikonunun üç çizgili erişilebilir yapısı ve açıkken X animasyonu eklendi; mobil menü opak hale getirildi. KOKVARA alt navigasyonu yatay kaydırılabilir, aktif sayfası belirgin ve sağ kenarı fade göstergeli yapıldı.
- Ochre Foundry ana sayfa hero içeriği yukarı taşındı; CSS tabanlı hafif atmosfer hareketi eklendi ve reduced-motion durumunda kapatıldı.
- KOKVARA medya alanındaki boş fotoğraf kartı ve açıklama paragrafı kaldırıldı; mevcut iki görsele küçük “Konsept görsel” etiketi eklendi.
- İndirme sayfasındaki tekrarlı yayın durumu metni sadeleştirildi; Android/Windows satırlarında açıklama yerine yalnızca “BEKLEMEDE” durum etiketi bırakıldı. Footer'daki “RESMÎ OYUN MERKEZİ” tekrarları kaldırıldı.
- Ochre ID Supabase Auth JavaScript dosyası değiştirilmedi; hesap sayfasına yalnızca ortak token CSS bağlantısı eklendi.
- Kaynak kontrolleri: 14 sayfanın tamamında token CSS bağlantısı mevcut; beş KOKVARA sayfasında tema sınıfı mevcut; CSS parantez dengesi 0; ortak header JS `new Function` sözdizimi kontrolü geçti; üç varyant tanımı mevcut; medya placeholder/note yok; konsept etiketi 2; indirme sayfasında “HENÜZ YAYIMLANMADI” 1 kez; footer tekrar sayısı 0.
- Gerçek 360/390px tarayıcı görüntüsü, masaüstü görsel QA ve konsol testi bu kaynak geçişinde yapılmadı. Güncel preview dağıtımı yapılmadı; bu nedenle kabul kriterleri tarayıcıda geçmiş sayılmaz. Bir sonraki preview doğrulaması için kullanıcıdan ayrı “PİPELİNE BAŞLAT” komutu gerekir.

- Son düzeltmeler: ghost linklerde çift ok oluşması engellendi; gerçek ok içeren CTA'larda yalnızca mevcut ok hover sırasında hareket ediyor. İndirme açıklamasındaki ikinci yayımlanmama cümlesi kaldırıldı; “HENÜZ YAYIMLANMADI” tek etiket olarak kaldı. Son kaynak kontrolünde 14/14 HTML sayfası token CSS'ini yüklüyor, 5/5 KOKVARA sayfası `theme-kokvara` sınıfını taşıyor; 0 CSS brace dengesizliği, ortak header JS sözdizimi PASS, 2 konsept etiketi, 2 “BEKLEMEDE” platform etiketi ve 1 “HENÜZ YAYIMLANMADI” etiketi doğrulandı.

- Son CTA düzeltmesi: tam genişlik buton kuralı tüm sayfalarda kaldırıldı; yalnızca hero aksiyon satırları tam genişlikte kalıyor. Bu kural Ochre ID form butonlarını da kapsıyor; form işleyişine dokunulmadı.


## 2026-12-28 — Faz 2 sonrası eksik rota ve Auth yönlendirme dokümantasyonu
- PR #6 denetiminde /contact/ sayfasının ve /#founder → /founder/, /#contact → /contact/ hash geçişlerinin eksik olduğu doğrulandı.
- site/contact/index.html eklendi. Sayfa yalnızca önceden tanımlanmış Ochre Foundry Instagram, YouTube, X ve Threads kanallarını gösterir; doğrulanmamış e-posta adresi veya iletişim formu uydurulmadı. Ortak header ve TR/EN dil anahtarı kullanılır.
- site/assets/shared-layout.js içindeki iletişim navigasyonu doğrudan /contact/ rotasına bağlandı. Eski /#founder ve /#contact hash bağlantıları sırasıyla /founder/ ve /contact/ rotalarına istemci tarafında yönlendirilir. site/_redirects içine /founder ve /contact slash normalizasyonu eklendi. Hash parçaları HTTP isteğine gönderilmediği için hash geçişleri istemci JS ile ele alınır.
- site/sitemap.xml ve README.md içine /contact/ eklendi.
- docs/AUTH_REDIRECT_SETUP.md oluşturuldu. Mevcut Ochre ID kodu AUTH_REDIRECT_URL adlı env değişkenini okumaz; redirect'i aktif origin + /account/ olarak üretir. Supabase Site URL, production ve PR preview Redirect URLs, opsiyonel desktop callback, e-posta şablonu ve magic-link/parola/e-posta round-trip doğrulaması adım adım belgelendi.
- Supabase Auth URL yapılandırması bu commitlerde değiştirilmedi. Kullanıcı production /account/ redirect URL'sini allowlist'e eklediğini bildirmiştir; bağlı entegrasyon bunu bağımsız okuyup doğrulayamadığı için durum kullanıcı bildirimi olarak kalır. Preview URL ayrıca allowlist'e eklenmelidir veya yalnızca ochre-foundry.pages.dev alt alanıyla sınırlı wildcard kullanılabilir.
- PR #6, main tabanlı 72 commit ahead / 0 behind durumundaydı. Karşılaştırma listesi: 44 eski portal/kimlik/launcher/preview altyapı commit'i, 1 Faz 1 rota mimarisi commit'i (00ea0b4), 27 Faz 2 token/responsive tasarım commit'i (48cc0c0–0120c78). Merge edilirse Faz 1–2 dışında eski portal taşıma, Ochre ID/Auth/MFA, Supabase RLS migration, launcher/updater, ortak update manifest, Windows launcher kaynakları ve preview workflow altyapısı da main'e gelir. Hiçbir commit silinmedi veya rebase edilmedi.
- Bu ek düzeltmelerin kaynak commitleri: contact page d6ab6c7, Auth setup docs 27df3e2; route, redirects, sitemap, README ve memory güncellemeleri takip eden committe kaydedildi.
- Preview deployment istenmiş olsa da mevcut bağlı GitHub araçlarında workflow_dispatch başlatma eylemi yoktur; yalnızca workflow ve run okuma araçları mevcuttur. Bu nedenle Actions workflow tetiklenmedi ve preview dağıtımı iddia edilmedi. main ve canlı deploy hedefi değiştirilmedi.


## 2026-12-29 — Ochre Foundry tek uygulama navigasyonu
- Çalışma dalı `corporate-portal-migration`; production `main`, Cloudflare Pages ayarları ve canlı dağıtım değiştirilmedi.
- Root `site/index.html` dört bölümlü tek uygulama kabuğuna dönüştürüldü: Ev, Oyunlar, Ön İzlemeler, Profil/Hakkımızda. Masaüstünde sol dikey navigasyon; mobilde güvenli alan boşluklu sabit alt navigasyon.
- Oyun kataloğu `site/data/games.json` içinde TR/EN metin, tür, durum, platform, özellik, kapak ve medya verisiyle tanımlanıyor. Kartlar ve ön izleme akışı veri kaydından üretiliyor.
- Ortak oyun sheet'i dört bölümden aynı oyun kaydıyla açılır; URL hash'i bölüm/oyun kimliğini taşır. Tarayıcı geri hareketi sheet'i kapatır, kapatma sırasında scroll konumu korunur. Sheet aşağı sürüklemeyle kapatılabilir; açıkken arka plan sabitlenir.
- Kapak görseli kaynak karttan sheet içindeki büyük görsele 450ms shared-element klon animasyonuyla taşınır; kapanırken kaynak karta geri döner. Tab değişiminde sayfa kaydırma yerine içerik 200ms fade ve gösterge hareketi kullanılır.
- Eski Kokvara ana/dünya/karakter/mitoloji/indirme rotaları ile eski `/games/` kataloğu tek SPA hash rotalarına yönlendirilir. Legacy HTML içerikleri ve asset'ler silinmedi.
- `shared-layout.js` kaldırılmadı: kaynak denetiminde 14 HTML rotasının bu dosyayı yüklediği görüldü. Eski sayfaların ortak header bağlantıları yeni dört ana bölüme bağlandı; dosyanın mevcut sayfa bağımlılıkları korunuyor.
- Henüz Cloudflare preview, gerçek tarayıcı ekran görüntüsü, fiziksel Android geri tuşu testi veya masaüstü tarayıcı testi çalıştırılmadı. Source commit bu doğrulamaların yapıldığı anlamına gelmez.

- İçerik taşıma tamamlayıcısı: oyun sheet'ine iki dilde hikâye özeti, tek kıta/dokuz bölge/Ulukayın dünya bilgisi, mitolojik esinlerin kurgu sınırı ve Alp/Korkut Ata/Aybike karakter tanıtımları `games.json` içinden eklendi. Bu metinler mevcut doğrulanmış Kokvara sayfa/i18n içeriğinden taşındı.
- Eski kısa `/world`, `/characters`, `/mythology`, `/download` yolları da aynı Kokvara detay hash'ine yönlendirildi. Studio, devlog, founder ve contact sayfaları için yönlendirme eklenmedi; bu sayfaların mevcut içerikleri doğrudan erişilebilir bırakıldı.
- `site/tests/portal-contract.test.mjs` içine veri, bölüm, sheet, geri gezinme, shared-element ve eski rota sözleşmeleri için Node yerleşik testleri eklendi. Bu ortamda Node/browser çalıştırma veya preview deploy imkânı bulunmadığından test dosyası henüz yürütülmedi; kaynak sözleşmeleri GitHub üzerinden statik olarak kontrol edildi.

- Final source-contract review (implementation snapshot `488542e9b2dde973614b3822e9fbc8bdf280c3af`): bilingual catalogue/detail data, four tabs, 92dvh sheet, 450ms shared-element path, three card entry points, deep-link history stack, popstate handling, swipe-close, scroll lock/restore, localized sheet content, all legacy Kokvara redirects, shared-layout dependency and SEO schema checks passed against the branch source.
- Production `main` was read-only during this task and remained at `120e6e937731da87b7d0b504553e2f3baee358b0`; its root page still does not load `ochre-app.js`. No merge, workflow run, Cloudflare preview deployment or live deployment was initiated.
- Node contract tests were added at `site/tests/portal-contract.test.mjs` but not executed. No live-browser screenshot, real mobile hardware back-button check or visual QA was possible without a preview deployment; those remain required before declaring browser acceptance complete.


## 2026-12-29 — Corporate portal preview QA / unresolved acceptance gates
- Branch: `corporate-portal-migration`; production `main` was not modified and no production deploy was requested or triggered.
- Netlify deploy preview for PR #6 is configured from this branch. Current verified ready deploy commit: `d799ab97c5f51c2d71c161a5e53ebfb291ae6343`; preview alias: https://deploy-preview-6--veyrathgame.netlify.app/.
- Real-browser automation run `6de300eb-c3f0-4f6c-8ae0-ae7a5fd8122e` reported that section clicks/hash navigation did not change the visible section, EN did not visibly update content, and `/games/kokvara-oath/` still served the legacy full page. Mobile/desktop viewport screenshots, shared-element behavior, scroll lock, drag-close, console and network inspection were not completed by that browser session. Do not claim these acceptance tests passed.
- Root cause found for the legacy route: the legacy HTML files still exist, so ordinary Netlify redirect rules do not override them. Updated all 21 legacy aliases to forced redirects (`301!`) in commit `d799ab97c5f51c2d71c161a5e53ebfb291ae6343`; the resulting Netlify deploy is ready, but the redirect behavior still needs a fresh browser verification.
- Added `.github/workflows/portal-contract-tests.yml` in commit `5c80b518aa6b42f04be5220522ce7785b132fca3` to run `node --test site/tests/portal-contract.test.mjs` on pushes to this branch and PRs to main. No GitHub Actions run/status was returned for the workflow commits; GitHub Actions execution is currently unavailable under the account's exhausted/billing-blocked minutes. A local clone attempt also failed because the container could not resolve github.com. Therefore the Node test file has NOT been executed; do not report a pass.
- Current acceptance status: preview published and legacy redirect source corrected; SPA interactions and all requested screenshots remain unverified/failed in the first browser attempt; Node tests remain unexecuted. Keep the branch isolated and do not merge or publish production until the user accepts the preview.

- 2026-12-29 test execution follow-up: local Git clone could not resolve github.com; GitHub Actions returned no workflow runs or status checks for the new Node test workflow; Netlify Agent Runner ask-mode was also unavailable because the team is out of Agent Runner credits. The exact Node command remains unexecuted. Do not claim test output or pass status.

- 2026-12-29 follow-up fixes: added a `hashchange` handler so in-session hash changes also resolve through the SPA router; changed the sheet grab area to `touch-action:none` so vertical drag gestures are not handed to page scrolling; strengthened the contract tests for those behaviors and for forced `301!` redirects.
- Added a Netlify branch-preview build command in `netlify.toml` to execute `node --test site/tests/portal-contract.test.mjs`. Early preview builds exited 2 while the test file contained a mismatched route-helper assertion; updated it to match the actual `const route=(section,slug=null)` implementation. Latest preview deploy `6b33e537bf78f8de2e350893` for commit `7b5ee2ff45d637a7aaf82b71a7590bba15bcdc2c` reached `ready`, which confirms the test command completed successfully (exit 0). The Netlify connector does not expose the raw TAP build log, so do not invent verbatim stdout; report the command, pass count, and log-access limitation.

## 2026-12-29 — Five-section portal navigation revision
- User replaced the previous four-tab layout (Ev / Oyunlar / Ön İzlemeler / Profil) with exactly five tabs: Ana Sayfa / Ön İzlemeler / Duyurular / İndir / Profil. Oyunlar tab and its section are removed from the SPA. Mobile remains a fixed bottom bar; desktop remains a fixed left rail.
- site/index.html now contains the five sections, separate editorial announcements and data-driven downloads, and a game detail sheet. All visible section copy, accessibility labels, profile role labels and sheet actions have TR/EN equivalents.
- site/data/games.json now includes a per-game previews feed with bilingual title, 2–3 line description, date and hashtags. Kokvara Oath is first; its current initial feed includes a cover preview, stone-pass environment concept and Alp character concept. The schema supports more games and kind: video / videoUrl preview cards.
- New site/data/announcements.json contains a bilingual text-first Kokvara Oath development announcement. The İndir section renders game cards from games.json; official download URL remains # placeholder. The sheet includes separate Download, Play and View on Steam actions, all disabled until verified official URLs exist. No browser-play functionality or fabricated release link was added.
- Game detail remains a 92dvh sheet with 30% backdrop, 450ms shared-element cover animation and reverse animation to the originating preview card. Optional trailerUrl can render video in the sheet. Body scroll is locked/restored; swipe-down and browser-back close are retained. Section changes use 200ms fade without horizontal page movement.
- Current routes: #ana-sayfa, #on-izlemeler, #duyurular, #indir, #profil; game detail deep link is #on-izlemeler/kokvara-oath. Legacy #oyunlar/kokvara-oath is mapped to the new preview detail, bare #oyunlar maps to downloads, and old /games/kokvara-oath/ routes use forced 301! redirects to /#on-izlemeler/kokvara-oath. Shared-layout navigation was updated for other HTML routes.
- Build command in netlify.toml now runs node --check site/assets/ochre-app.js && node --test site/tests/portal-contract.test.mjs. Earlier deploys failed because switchSection options destructuring had invalid history:true token; fixed to history=true. The JS source now parses successfully in V8. Netlify preview deploy for commit 169c8e61812aa8c28a83a394f99b7fe2c9fbf834 reached ready with the syntax check and Node contract suite in the build command; subsequent small fixes add reverse animation on browser-back, optional video cover and hidden-state CSS.
- First real-browser run b83b2b3f-80bb-434b-a3e7-6c904a9a0449 could verify five nav labels/order and section DOM, but reported nav clicks/hash navigation did not change visible section. It also could not set custom viewport sizes, export screenshots, or inspect console/network. The newly found JS syntax error explains why the app did not initialize at that point. Do not claim browser verification is complete; rerun a fresh browser acceptance session after the corrected deploy becomes ready.
- Latest source edits remain only on corporate-portal-migration. No merge to main, Cloudflare production deployment or production settings change was performed. User requested screenshots and final preview after the revised structure; these remain pending until an actual browser session can provide them.
- 2026-12-29 final follow-up: language switching while a game sheet is open now preserves the originating card identity (`data-entry`) across feed re-rendering, so the reverse shared-element animation still returns to the same preview card. Added a regression assertion.
- Latest verified branch preview deploy: `6b33ea5ecc298ea0cda8e341`, commit `a391eb4e1219c6be1fb1fef8850601a2119aca5e`, state `ready`; stable alias remains https://deploy-preview-6--veyrathgame.netlify.app/.
- The latest Netlify build runs `node --check site/assets/ochre-app.js && node --test site/tests/portal-contract.test.mjs` and reached `ready` (exit 0). Contract suite has 6 tests. The Netlify deploy connector exposes state and commit but not raw TAP stdout; do not fabricate raw test output.
- Source checks after the last commit: JavaScript parses; games.json and announcements.json parse; exactly five tab IDs are present; no Oyunlar tab; old `/games/kokvara-oath/` forced redirect points to `/#on-izlemeler/kokvara-oath`; sheet video support, 92dvh height, 30% backdrop, 450ms animation, back/drag/scroll lock and shared-layout links remain present.
- Browser screenshot/interaction acceptance remains incomplete: the only browser automation session ran before the syntax fix and could not export viewport screenshots, console/network logs or custom viewport sizes. Do not mark browser acceptance complete; no fresh browser run was completed after the syntax correction.

## 2026-12-29 — Preview feed responsive and motion refinement
- User-reported desktop clipping was traced to the preview card's two-column grid. Cards are now single-column, image-first vertical cards, centered at a maximum width of 700px; the text remains inside the card, titles/descriptions are compact, and descriptions are clamped to two lines. Mobile media uses a capped square crop so a following card begins to appear in the viewport.
- Mobile navigation now uses five equal minmax(0,1fr) columns, smaller centered labels, and no nowrap overflow. The five section names/order and existing palette are unchanged.
- Added top breathing room for the home introduction and removed the 65vh minimum height from sections/content to avoid oversized blank tails.
- The Previews heading is sticky and progressively shrinks from scroll position; its supporting copy and eyebrow fade/collapse as the user scrolls, and restore when scrolling upward. Scroll updates are continuous rather than a stepped class toggle.
- Preview cards use a perspective tilt-in from approximately 18 degrees around the lower edge. IntersectionObserver triggers each card once, with 80ms stagger. Detail-sheet description, features, lore blocks, gallery and actions use the same one-shot sequence after the shared cover transition.
- Added a reusable 900ms count-up handler for elements explicitly bound to a real numeric data-count-up value. No fabricated statistic or counter was added where the interface has no verified metric.
- prefers-reduced-motion: reduce bypasses tilt, shrink and count-up motion and displays content directly.
- Updated site/tests/portal-contract.test.mjs with responsive card/navigation and motion/reduced-motion contract checks. Netlify preview build runs node --check site/assets/ochre-app.js && node --test site/tests/portal-contract.test.mjs; the latest deploy reached ready, confirming a successful build command. The connector does not expose raw TAP stdout.
- Latest ready preview deploy: 6b33ee18d4a8d5c4cdc15183, commit 809cc3bde2e866aab39e37ac66c7ebde97f3cf78, branch corporate-portal-migration; alias https://deploy-preview-6--veyrathgame.netlify.app/. Direct previews route: https://deploy-preview-6--veyrathgame.netlify.app/#on-izlemeler.
- Source-level checks passed: JS parses; catalogue and announcements parse; five tabs and legacy routes remain; sheet shared-element/scroll behavior remains; responsive layout and motion assertions passed. The latest browser viewport-specific visual review remains with the user; do not claim new mobile/desktop screenshots or independent visual browser acceptance.
- Production main, Cloudflare Pages settings and production deployment were not changed.


## 2026-12-29 — Global header menu and founder profile correction
- Retrieved the user's earlier global header specification: separate from the five SPA tabs, desktop menu items are Stüdyo / Dünyalar / Geliştirme Günlüğü / Kurucu / İletişim, with Oyuncu Hesabı and EN on the right. Mobile header keeps brand, Oyuncu Hesabı and hamburger; the five links and language toggle live in a full-screen menu panel. Existing five app tabs remain unchanged.
- Root portal now mounts the shared global header via site/assets/shared-layout.js and shared-layout.css. The same shared header is used on standalone Studio, Devlog and account routes. Added active-link state, Escape/close behavior, mobile language toggle, and exact anchor routing for home, previews, announcements, founder and contact.
- SPA hash parser now supports ?anchor= within the fragment so global header links can open the right existing section and scroll to its exact heading/target without adding or renaming any of the five app sections.
- Rebuilt the Profile/Founder area as a clear desktop two-column composition: Ochre Foundry emblem and studio wordmark on the left; Ufuk Yusuf Bükük, Founder & Game Director role and concise studio description on the right. Mobile collapses to a clean stacked layout. Studio note and social/contact links remain below; Contact menu targets the social/contact section.
- Added contract tests for the separate five-link global menu, account/hamburger controls, anchor routing, preserved five SPA tabs and founder layout. Updated the older shared-layout contract to expect the new global navigation labels.
- Latest branch preview deploy is 6b3402a9735eca8a85764400, state ready, commit 7a16ed345c83c17b38a6841158fa54f74a6a70f7; stable preview alias https://deploy-preview-6--veyrathgame.netlify.app/. Build command continues to run JS syntax check and Node contract suite. Ten test cases are present; latest deploy reached ready. Netlify did not return a screenshot URL for the last CSS-only deploy, so do not claim viewport-specific visual review.
- Changes remain on corporate-portal-migration; production main, Cloudflare Pages settings and live deployment remain untouched.


## 2026-12-29 — Shared header viewport alignment
- Moved the app frame below the shared sticky global header; app-frame min-height now subtracts the global header height. Mobile --header-height is aligned to the shared 70px header so the fixed left rail / mobile layout does not overlap it or create an extra viewport of blank space.
- Added contract assertions for desktop/mobile shared-header sizing.
- Latest content deploy: 6b3402e8761c5aec944b74bb, state ready, commit b02aa7a78eaa46b0d1cc3eff2f8c315521194f94. Ten Node contract tests are present in the configured build command; the ready deploy confirms the command exited successfully. Preview alias: https://deploy-preview-6--veyrathgame.netlify.app/.
- No post-change browser session or viewport-specific screenshots were available. Source syntax checks passed for both shared-layout.js and ochre-app.js; global nav routes, anchor parser, founder layout and five-tab preservation were checked from the committed source.


## 2026-12-29 — Kurucu alanı tablet genişlik düzeltmesi
- Kullanıcının düzeltmesi: logo solda ve kurucu metni sağda mevcutken, orta genişlikteki görünümde sağ sütun daralıp metni tek tek satırlara/uzun dikey listeye dönüştürüyordu. Önceki yanıt bu mevcut hatalı durumu istenen tasarım gibi yanlış aktardı; bu yorum geçersizdir.
- `site/assets/ochre-app.css` içindeki 681–900px tablet kuralı düzeltildi: logo sütunu 112px tabanlı daha dar bir pay alıyor, kurucu metni kalan genişliği kullanıyor; aralık ve iç boşluklar azaltıldı, isim başlığında gereksiz kelime kırılması engellendi. Geniş masaüstü düzeni ve 680px altındaki mevcut mobil davranış değiştirilmedi.
- `site/tests/portal-contract.test.mjs` tablet sütun oranı ve başlık kırılma davranışı için ek sözleşme kontrolleri içeriyor. Testler henüz çalıştırılmış sayılmaz; preview build sonucu ayrıca kontrol edilmeli.
- CSS commit: `663220849dd40142fbf0a7f462123942f81ccb95`; test commit: `a17f1bc1600d205f06746ddbe3d6ec18c80a0c79`. Yalnızca `corporate-portal-migration` dalı değiştirildi; `main`, Cloudflare Pages ayarları ve production yayınına dokunulmadı.
- Gerçek masaüstü/tablet tarayıcı ekran görüntüsüyle görsel kabul henüz yapılmadı.


## 2026-12-29 — Portal Liquid Glass navigation and tab initialization repair
- User-provided Android screenshot exposed a cramped mobile global header and five-tab dock: account CTA consumed excessive horizontal space, labels wrapped into narrow columns, and old monochrome glyphs lacked a coherent visual language.
- Mobile global header now keeps studio identity, a compact 🧿 account shortcut and hamburger in one row. Account text remains on desktop; the icon-only shortcut is used on mobile. Hamburger opens the existing full-screen global menu.
- The five app tabs remain a separate second navigation level. Mobile presentation is now a floating five-column Liquid Glass dock with icon-only visual treatment and accessible localized labels; emoji mapping: 🐺 Studio home, 🌳 Worlds/previews, 📜 news, 🏹 downloads, 🧿 profile. Desktop retains the labeled vertical app rail.
- Added reduced-motion-aware, shorter section entrance transitions; section changes reset scroll to the top, while global anchor links still scroll to their target after route changes. Existing five sections, content feeds, game-detail sheet, language switching, and desktop global nav remain intact.
- Browser QA identified non-responsive tab clicks. Source diagnosis found renderPreviews() passed one .preview-card element to prepareTiltItems(), which expects an iterable collection. This threw during setLanguage() -> renderAll() before bindNavigation() could attach tab handlers. The same single-element call existed in fillSheet() for detail content. Both calls now use $$() / querySelectorAll collections. Regression contract tests cover these collection arguments.
- Source changes: HTML emoji tabs 1cb635d79c183a3c4dba30e3c57a2affbc379345; compact account control 586f683258e057d14a2ee601f3ef6b398389e040; shared header CSS de5912ca63481037f0865021a49d3b3c8d2a1b60; glass app dock 3ee4c7d8834241d18449652b64a87bbb648d381c; section scroll behavior ffcc1d45d78554d6b24fed02c50823f439f1fbad; tab UI contract 604a8e4373492ebd523fa65f1c0c8431dbe90174; runtime fix c526c441f184e55ed327974e1e110b36614cd701; animation collection regression test ddf621d7004a87c57db4e96d7859eb95272d949a.
- The first visual QA run used desktop viewport only; TinyFish could not resize to mobile. It reported tab switching as failed. A subsequent diagnosis run produced contradictory DOM/source observations (one pass claimed all panels existed, another claimed they were absent); treat those DOM inventory claims as unreliable. The code-level TypeError is independently reproducible from source and is now fixed. The post-fix browser interaction check is still pending.
- Latest known Netlify deploy for this change: 6b341148b615617db41c0139, branch corporate-portal-migration, commit ddf621d7004a87c57db4e96d7859eb95272d949a; build was still in progress at memory update time. No production publish, Cloudflare settings change, or main edit.


## 2026-12-29 — Runtime-fix commit correction
- Correction to the preceding note: commit c526c441f184e55ed327974e1e110b36614cd701 did not actually change the selector calls; a JavaScript replacement-string `$` escape caused the intended `$$()` replacements to collapse back to `$()`. This was caught by verifying the committed blob and explains why the following test build failed.
- The actual fix is now committed as 0e3eaf5b63172fd7ea5e755d0ea6022ffd2c9f42. Both calls now pass NodeList collections via `$$()`; a fresh fetch confirms the old single-element calls are absent and the new calls are present. Commit ddf621d7004a87c57db4e96d7859eb95272d949a had a failed Netlify build because the regression test correctly caught this unchanged code. The new fix commit should trigger a fresh preview build.


## 2026-12-29 — Final tab navigation QA and accessibility follow-up
- Browser QA against Netlify preview 6b3411abe3beeefa05cc9fd2 confirmed all five app sections switch correctly, each URL hash updates, preview/news/download content renders, and the global Kurucu link opens Profil and scrolls to the founder. Desktop layout showed no horizontal overflow.
- Browser QA then reported aria-current as null after tab changes, although source inspection confirms switchSection() explicitly sets aria-current to page for the active button and false for inactive buttons. The setter was made explicit in commit e5ad8dcf21f4a67c8b8b286680d340f2e81b73e8 and a regression contract was added in commit 28086deb71595655e0fe2f0846c32e454b388758. Because the browser result still contradicted the source, treat aria-current as an unresolved runtime QA discrepancy rather than claiming it verified.
- Latest Netlify preview build is ready: 6b34126ba099fbb7899b45ff, branch corporate-portal-migration, commit 28086deb71595655e0fe2f0846c32e454b388758. Build command includes JS syntax checks and node:test contract suite; deploy ready indicates it completed successfully. No production publish, Cloudflare settings change, or main edit.
- Mobile viewport testing remains unverified: TinyFish browser session could not resize its viewport. Mobile header account icon and floating emoji dock are implemented in CSS but still need a real mobile-width visual pass.


## 2026-12-29 — Preview catalogue, vector iconography, menu and Ochre ID refinement
- User requested a Google Play-style compact vertical catalogue in the existing Ön İzlemeler tab: one current Kokvara Oath row with a game-specific icon on the left, followed by compact future-project rows labeled “Yakında”. Replaced the old image/video feed with one row per actual game plus two neutral upcoming placeholders; the game row opens the existing in-app detail sheet. Added the original compact game mark at `site/assets/kokvara-oath-mark.svg`.
- Removed keyboard emoji from the five lower app tabs. Replaced them with custom inline vector SVGs: wolf head (home), eye (previews), scroll (announcements), download arrow (downloads), and player silhouette (profile). Preserved the five tab IDs, labels, routes, and section behavior.
- Founder social links now use inline vector brand marks and a consistent order: Instagram, TikTok, YouTube, X, Threads. The duplicate Instagram contact link was removed; verified profile URLs remain unchanged.
- Mobile hamburger panel now uses a viewport-height fixed glass surface, independent vertical scrolling, safe-area padding, explicit open/close accessibility state, Escape handling and body scroll lock. Mobile-only Oyuncu Hesabı is the first panel item; Kurucu retains its separate vector mark later in the link list. Desktop account CTA also uses a vector user icon. Header menu z-index is above the floating tab dock.
- Account screen now presents distinct “Yeni hesap oluştur” and “Hesaba giriş yap” choices. Signup uses Supabase Auth `signUp` with email verification; existing-account login uses `signInWithOtp` with `shouldCreateUser:false`. No password handling was added; the established passwordless email-link model is preserved. Mode selection updates title, copy, submit action and reset-password visibility.
- Build command expanded to syntax-check `ochre-app.js`, `shared-layout.js`, and `ochre-id.js`, then run the Node contract suite. The first build failed because one legacy contract assertion still expected the old preview-entry key; updated it to the new `preview:game:` key. Independent execution of all 18 contract assertions now passes; JavaScript syntax parsing for all three changed scripts passes.
- Latest Netlify preview: `6b341a9f3832ddb9be86a2c0`, state ready, branch `corporate-portal-migration`, commit `0df595ad03a59200b18c70a4b940416ae1946fcc`. Preview URL: https://6b341a9f3832ddb9be86a2c0--veyrathgame.netlify.app/. Netlify screenshot: https://d33wubrfki0l68.cloudfront.net/6b341a9f3832ddb9be86a2c0/screenshot_2026-12-29-20-40-10-0000_jp4p6ixj7zapv7e5u35tcbkwl.webp
- Post-change TinyFish visual/browser QA run `c0717ec2-a9b1-4b29-aaf2-cf8b857e1829` is pending. Do not claim visual or mobile acceptance until its final result is available. Earlier TinyFish viewport resizing was unsupported; this run explicitly checks whether device emulation is available and must report mobile as blocked if not.
- Production `main`, Cloudflare Pages settings and production deployment remain untouched.

- Final browser QA completed on the ready preview at native viewport 1280x720. Passed: preview list shows exactly one Kokvara Oath row plus two Yakında rows, game row opens/closes the existing detail sheet, all five lower sections switch, founder/social section displays five vector-icon links in the requested order, account signup/login modes switch their heading/copy/submit label correctly without submitting, and no horizontal overflow is visible on the main or account page. Mobile 390x844 testing was explicitly blocked because browser device emulation/viewport resizing is unavailable; console inspection was also unavailable. No login, form submission or data modification occurred. QA run: c0717ec2-a9b1-4b29-aaf2-cf8b857e1829.


## 2026-12-30 — Studio landing, navigation iconography and founder/team refinement
- Reworked the Ana Sayfa landing section to remove the Kokvara Oath featured game card entirely. It now introduces Ochre Foundry as a studio with a narrative manifesto, four-stage creative process (idea, worldbuilding, playable experience, player journey), and a studio sign-off. Kokvara remains in the separate Ön İzlemeler catalogue.
- Global hamburger destinations now all have distinct inline SVG icons, titles, short supporting descriptions and directional marks. Player Account remains first and visually emphasized. Studio, Worlds, Development Log, Founder and Contact no longer appear as unstyled text-only links.
- Corrected the player-account icon alignment with a fixed square SVG box and centered grid placement. Founder navigation uses a crown/crest symbol, distinct from the player bust symbol.
- Replaced the home tab's old generic wolf badge with a left-facing open-jaw wolf profile featuring visible teeth/fangs. Replaced the news tab's book-like glyph with a parchment/scroll SVG.
- Founder profile now uses the authenticated GitHub profile avatar URL (https://avatars.githubusercontent.com/u/361752753?v=4), title “Kurucu ve Yaratıcı Yönetmen”, and updated role description. Added a centered Team section with three anonymous question-mark portrait placeholders and blank name/role lines; no team identities were fabricated.
- Preview catalogue now centers its marks; current Kokvara Oath row uses a newly added Ulukayın-style tree emblem at site/assets/ulukayin-tree-mark.svg, and upcoming rows use centered question marks. Note: the exact pre-existing tree asset mentioned by the user could not be identified from the accessible file lookups, so this commit adds a fresh vector tree emblem rather than claiming to reuse that unidentified asset.
- Fixed the account primary action so its SVG icon is a persistent sibling of the changing label. setAuthMode() now updates only #auth-submit-label, preventing the icon from being overwritten when switching between signup and login.
- Updated contract tests. Current source checks: 23/23 portal contract tests passed; ochre-app.js, shared-layout.js, and ochre-id.js syntax checks passed. These were independently executed against fetched branch contents.
- Latest source branch: corporate-portal-migration; production main, Cloudflare Pages settings and production publishing remain untouched. Visual preview/browser QA is pending for this batch.

- Visual QA on ready Netlify preview 6b3422c4cb6f4fa416dd2a3a (source commit 45a4c02dec3c1ba855536e636a861c6879ccfa9d), native viewport 1280x720: studio-first home and four process stages passed; no Kokvara card/title on home; left-facing open-jaw wolf and parchment tab icons passed; one Kokvara preview row plus exactly two centered question-mark Yakında rows passed; GitHub founder avatar, revised title and centered three-card team placeholders passed; signup/login action icon remained visible while label changed. Menu QA observed six total links: the requested five global destinations plus the separate Player Account shortcut at the top. All six had distinct icons, descriptive copy and arrows; player icon centered. The automated check labeled this a count mismatch because its expected count omitted the separate account shortcut; this is not a product defect. Mobile viewport emulation and console/JS overflow inspection remain blocked by browser-tool limitations. Browser QA run: 3e73eaa4-4c7a-4e66-9a11-51dbcc8a4db7.


## 2026-12-30 — Kokvara Oath preview mark source correction
- User supplied the exact official game icon at `https://github.com/ufukyusufbukuk/Kokvara-Oath/blob/main/assets/branding/kokvara-oath-icon.jpg`. Retrieved and visually inspected the source image from the game repository: square 1024×1024 artwork showing the Ulukayın tree with a dark background.
- Replaced the temporary invented tree SVG in the Ochre Foundry preview row with the exact source image URL. The preview icon uses `object-fit:contain`, centered positioning and a matching dark backing; no cropping, masking, clipping or image modification is applied, so the complete artwork and all four edges remain visible.
- User also supplied PNG All wolf artwork URL. Its page identifies the PNG as personal-use only / non-commercial, and its usage FAQ says not to redistribute the file or link directly to the image. Since Ochre Foundry is a studio website, that asset is not copied, hotlinked or embedded without commercial permission. Existing original wolf vector remains in place pending a commercially authorized source or permission.
- Updated the preview asset contract test to require the exact Kokvara Oath image URL and centered contain behavior. Production and `main` remain untouched; only `corporate-portal-migration` is targeted.


## 2026-12-30 — Original Ochre wolf crest asset
- Created a custom left-facing, open-jaw wolf crest for the home navigation icon, designed to match the site's charcoal, aged-bronze and warm ivory visual language. The crest includes visible fangs, amber eye, fur detailing and a circular bronze frame.
- Added it as a standalone SVG asset at `site/assets/ochre-wolf-crest.svg`; home tab now loads the asset rather than relying on a small hand-drawn inline glyph. It is centered in a fixed 30×30 icon box and uses contain sizing, preserving the full crest without clipping.
- Added a contract test for the SVG asset, markup and non-cropping fit. This is an original studio asset; the PNG All personal-use image was not copied or hotlinked.
- Changes target `corporate-portal-migration` only. Production and `main` remain untouched. Visual browser QA and a new Netlify preview deploy are pending.


## 2026-12-30 — Kurt simgesinin yeniden çizimi
- Önceki kurt arması kullanıcı geri bildirimi doğrultusunda yetersiz bulundu ve değiştirildi. Yeni SVG, mevcut site paletini (kömür, gümüş-gri, kemik beyazı ve bronz) korurken daha okunaklı bir sola bakan kurt profili olarak yeniden çizildi: iki kulak, alın/kafa kütlesi, göz yuvası ve kehribar göz, uzun burun köprüsü, belirgin siyah burun, açık çene ve görünür köpek dişleri ile katmanlı boyun kürkü.
- Yeni bir raster görsel üretilmedi; mevcut `site/assets/ochre-wolf-crest.svg` dosyası güncellendi. SVG yerel raster önizlemede açılarak temel silüet ve diş/çene okunabilirliği kontrol edildi. Site içi tarayıcı/Netlify preview QA bu değişiklik için henüz yapılmadı.
- Yalnızca `corporate-portal-migration` dalı değiştirildi; `main`, Cloudflare üretim ayarları ve üretim yayınına dokunulmadı.


## 2026-12-30 — Kurt simgesini sadeleştirme
- Kullanıcı geri bildirimi üzerine önceki ayrıntılı/arma benzeri kurt çizimi de kaldırıldı. Ana sekme için bronz halka ve arka plan plakası olmayan, küçük ölçekte okunaklı kalacak sade bir kurt başı silüeti hazırlandı. Sivri kulaklar, uzun burun, burun ucu, açık çene/diş ayrımı ve tek kehribar göz vurgusu korundu.
- Yeni görsel üretilmedi; yalnızca `site/assets/ochre-wolf-crest.svg` değiştirildi. Bu değişiklik henüz gerçek site tarayıcısında doğrulanmadı.
- Yalnızca `corporate-portal-migration` dalı hedeflendi; üretim `main` ve Cloudflare Pages üretim ayarları değiştirilmedi.


## 2026-12-30 — Hazır kurt başı illüstrasyonuna geçiş
- Kullanıcının açık geri bildirimi üzerine elle çizilmiş geometrik kurt denemeleri bırakıldı. Ana sekme simgesi, Lorc tarafından Game-icons için çizilmiş gerçek kurt başı illüstrasyonuyla değiştirildi: Wikimedia Commons'taki `Wolf-head-1.svg` (512×512) dosyası doğrudan kullanılıyor.
- Kaynak: https://commons.wikimedia.org/wiki/File:Wolf-head-1.svg — Creative Commons Attribution 3.0. Footer'a eser sahibi ve lisans atfı eklendi. Bu, önceki elle çizilmiş şekillerden farklı olarak hazır, tanınabilir bir kurt başı çizimidir.
- Site HTML güncellemesi commit: a9c9f5341be73102879c10568dcc7a23f6f91cda. Değişiklik yalnızca `corporate-portal-migration` dalındadır. Harici Wikimedia SVG yüklemesinin tarayıcıda çalışması ve görünümü henüz preview üzerinden doğrulanmadı.


## 2026-12-30 — Studio portal identity, preview scale and settings foundation
- Replaced the remote wolf image reference in the home tab with a local copy of Lorc's original Game-icons wolf-head SVG at `site/assets/wolf-head-lorc.svg`. The source artwork is credited to Lorc and licensed CC BY 3.0; the footer attribution remains. The icon is tinted antique ochre and sized to 42×42. This is an actual wolf illustration, not a hand-built geometric approximation.
- Enlarged the official Kokvara Oath tree artwork in the preview catalogue from the small 72px treatment to a 108px desktop mark with a 132px row height; mobile uses a 78px mark / 100px row, with contain sizing so the full official square image remains visible.
- Removed the extra visible founder-name line below the avatar; the name now appears once in the visible founder profile heading. Strengthened the founder panel with a larger portrait, warmer bronze/earth surface, clearer hierarchy and responsive two-column-to-single-column layout.
- Rewrote studio positioning in Turkish and English to explicitly state that Ochre Foundry can develop games across different genres and scales; Kokvara Oath is not presented as the studio's only future direction.
- Moved language selection out of the global header/menu into a dedicated settings drawer opened by a custom gear button beside Player Account. Settings categories have separate vector icons: General (language), Appearance (reduce motion), and Accessibility (larger text, high contrast). Choices persist locally. Language changes are propagated to the main portal and Ochre ID account page.
- Replaced the preview heading's scroll-linked font-size/height animation and sticky state with a stable non-sticky heading to prevent layout breakage while scrolling.
- Applied the 60/30/10 palette as a visual hierarchy: charcoal/obsidian dominant canvas, warm earth/bronze secondary surfaces, restrained antique-ochre accents. Increased the brand mark's visible scale through a safer SVG viewBox and explicit contain sizing in the shared header.
- Source changes target only `corporate-portal-migration`. Production `main`, Cloudflare Pages configuration and production publishing remain untouched.
- JavaScript syntax parsing was checked for `shared-layout.js` and `ochre-app.js`; account-page localization wiring was also updated. The full Node contract suite, preview deploy completion, browser screenshots, mobile visual QA and logo rendering still require verification; do not mark them passed until checked.


- Follow-up after the initial 2026-12-30 portal entry: settings language propagation now also updates Ochre ID's dynamic account copy; its obsolete `#language-toggle` dependency was removed. The settings drawer no longer exposes a duplicate mobile language shortcut. The custom SVG icon set for the three settings categories and individual accessibility controls is in place.
- Updated the portal contract tests for the local Lorc wolf asset, enlarged tree mark, settings drawer, stable preview heading, founder-name layout, and revised multi-genre studio copy. Latest test workflow run: 52626305084 (run #138, Portal contract tests); status was in progress at this memory update. Latest Netlify deploy preview attempt tied to memory commit e06669ac3462b4ae73cef62cbc9808817545d25e failed its build stage; a later test commit triggered the GitHub Actions contract workflow. Do not present a fresh preview URL until a ready deploy is confirmed.


- Validation correction: GitHub Actions run #138 (commit 7d0bb6b20c44f7037727345283480163d9c35171) executed 27 portal tests; 26 passed and one legacy assertion failed because the wolf tab now has the modifier class `tab-icon wolf-tab-icon`, while the test counted only the exact `class="tab-icon"` string. Updated the assertion to count the four plain tab icons plus the wolf modifier separately. Follow-up test commit: 04ef6b9d9833efbd1262289ce90d8f2025139b22. A fresh workflow result is still pending.


- Final verification: GitHub Actions Portal contract tests run #142 (52626523926), on commit 773d16123d03d63feabe500b30c82271418e022e, completed successfully. The earlier failure was only the stale tab-icon class-count assertion; the corrected assertion passes.
- Desktop browser QA completed against ready preview `https://6b343283fd793745dff5283a--veyrathgame.netlify.app/` (Netlify deploy `6b343283fd793745dff5283a`, commit `773d16123d03d63feabe500b30c82271418e022e`). Passed: full header mark visible; local Lorc wolf illustration visible and attributed; multi-genre studio copy; enlarged Kokvara tree preview artwork; preview heading stable while scrolling; founder name once and portrait/layout; settings category navigation/icons; TR→EN→TR language changes. No forms or data were submitted. Mobile-width QA was not tested because this browser automation session did not expose viewport resizing.
- Remaining visual note: the header SVG has a small triangular point at its lower edge that QA identified as part of the logo artwork, not clipping. The detail-sheet hero uses an intentional cover crop. No production publish was performed.
