# KOKVARA OATH WEB — PROJECT MEMORY
Updated: 2026-12-13

## Purpose
Official KOKVARA OATH companion website at https://kokvara-oath.pages.dev. This is an information, release and download portal, NOT a browser-playable game.
Never add a PLAY button, browser game launcher or browser gameplay flow.

## Design direction
- Turkic mythology and Central Asian steppe atmosphere.
- Obsidian black and antique bronze as primary colors; silver and steppe green accents.
- Cinematic but lightweight visuals; responsive mobile-first layout.
- Turkish and English language support, extensible for future locales.
- Sections: home, game overview, story/world, mythology, blessings, creatures, characters, media, PC/Android downloads, release history and support.
- Do not invent download URLs or claim builds are available until verified.

## Hosting and build
- Cloudflare Pages site repository: soireeio/Veyrath-Web, default branch main.
- wrangler.toml publishes ./site.
- Main page: site/index.html.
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


## 2026-12-28 — Preview workflow görünürlük düzeltmesi
- Kullanıcı GitHub Actions sayfasında önizleme dağıtım workflow'unu göremedi. Kök neden: `workflow_dispatch` tanımlı dosya yalnızca `corporate-portal-migration` dalındaydı; GitHub manuel çalıştırma için workflow dosyasının varsayılan dalda da bulunmasını gerektirir.
- Aynı izole preview workflow'u `.github/workflows/deploy-cloudflare-pages-preview.yml` yoluyla `main` dalına eklendi (commit `944d23aea0a6841e55ad59729ce99cd075a34ace`). Bu yalnızca manuel çalıştırma girişini görünür kılar; job yalnızca `corporate-portal-migration` dalı seçildiğinde çalışır ve Pages'in `migration-preview` dalına dağıtır. Ana site içeriği, production Pages dalı ve canlı site değiştirilmez.
- Workflow tetikleme işlemi mevcut GitHub bağlantısında desteklenmiyor; kullanıcı Actions sayfasından Run workflow seçmelidir. İki Cloudflare secret kullanıcı tarafından eklendiği bildirildi; secret değerleri okunamaz ve doğrulanamaz. Preview dağıtımı henüz gerçekleşmiş sayılmaz.

## 2026-12-28 — Windows launcher workflow cross-repository checkout düzeltmesi
- Kullanıcının paylaştığı kırmızı run logunda anonim HTTPS git clone adımı, etkileşimsiz runner'da kullanıcı adı/parola isteyemediği için başarısız oldu. Hata Godot export veya launcher testlerinden önce, oyun kaynağını indirme aşamasında oluştu.
- .github/workflows/windows-launcher-validation.yml içindeki anonim git clone kaldırıldı. Oyun kaynağı artık SHA ile pinlenmiş actions/checkout üzerinden soireeio/Kokvara-Oath / main olarak GITHUB_WORKSPACE/Kokvara-Oath konumuna alınır; token credential olarak kalıcı yazılmaz (persist-credentials: false).
- Workflow, KOKVARA_OATH_READ_TOKEN secret'ı yoksa klonlamaya başlamadan anlaşılır hata verir. KULLANICI İŞLEMİ GEREKİYOR: ochre-foundry-portal deposunun Actions secrets alanına, yalnızca soireeio/Kokvara-Oath deposunda Contents: Read yetkisi olan fine-grained token, KOKVARA_OATH_READ_TOKEN adıyla eklenmeli. Token değeri repoya veya workflow dosyasına yazılmamalıdır. GitHub bağlantısı bu secret'ı oluşturamadığından otomatik eklenmedi.
- Workflow kaynak düzeltmesi commit'i: 958bc08d12c2354a552603b23adb42a6d32114a6 ([skip ci]). Workflow yeniden çalıştırılmadı; kullanıcı PİPELİNE BAŞLAT demedi. Token secret eklenip açık izin verilmeden yeni doğrulama yapılmış sayılmaz.
- Sonraki adım: secret eklendikten ve kullanıcı PİPELİNE BAŞLAT dedikten sonra Windows Launcher Validation tek kez çalıştırılmalı; ardından tüm job/step sonuçları incelenmeli.


## 2026-12-28 — Windows launcher publish derleme düzeltmesi
- `52360238898` numaralı manuel Windows launcher doğrulamasında cross-repo checkout, Godot 4.3 Windows x64 export ve launcher xUnit testleri başarılı oldu (12/12). Yayınlama adımı `MainWindow.xaml.cs` içindeki `HttpClient` türünün çözümlenememesi (`CS0246`) nedeniyle durdu.
- Kök neden: WPF SDK'nın .NET 8 hedefinde varsayılan implicit using listesi `System.Net.Http` ad alanını içermiyor. `MainWindow.xaml.cs` dosyasına açık `using System.Net.Http;` eklendi. Kod değişikliği commit'i: 8e36d124590532643bb241d3a582629b833609cd (`[skip ci]`).
- Pipeline yeniden çalıştırılmadı; düzeltmenin publish aşamasında doğrulanması için kullanıcıdan açık `PİPELİNE BAŞLAT` komutu beklenir.


## 2026-12-28 — Windows launcher publish ikinci derleme düzeltmesi
- Run `52360918041`, job `161952378893`: cross-repository checkout, Godot 4.3 Windows x64 export ve launcher testleri başarılı; xUnit 12/12 geçti. Publish adımı bu kez `Path`, `File`, `Directory` ve `InvalidDataException` için `System.IO` ad alanı bulunamadığından başarısız oldu.
- Önceki committe eklenen `System.Net.Http` importu doğruydu; ikinci hata ayrı eksik importtu. `MainWindow.xaml.cs` dosyasına açık `using System.IO;` eklendi. Kaynak commit'i: 9b493ba083287da58fb87a42e0258220de552378 (`[skip ci]`).
- Godot export logunda iki eklenti klasörünün bulunamadığına dair uyarı ve CSV translation locale sayısı uyuşmazlıkları da görüldü; export yine de başarıyla üretildi. Bunlar bu run'ın kırmızıya düşme nedeni değildi ve ayrıca incelenmeli.
- Pipeline yeniden çalıştırılmadı; kullanıcıdan açık `PİPELİNE BAŞLAT` komutu beklenir.


## 2026-12-28 — Windows launcher pipeline export uyarısı temizliği
- Yeşil run `52361487593` / job `161954313565` doğrulandı: cross-repo checkout, Godot 4.3 Windows x64 export, xUnit 12/12 ve self-contained Windows x64 launcher publish başarılı.
- Kokvara Oath export logundaki eksik `godot_state_charts` ve `dialogue_manager` klasörlerinin nedeni, launcher workflow'unun oyun deposunu checkout ettikten sonra iki sabitlenmiş Git submodule'ü indirmemesi ve `scripts/prepare_editor_addons.sh` hazırlık adımını çağırmamasıydı. `.github/workflows/windows-launcher-validation.yml` içine yalnızca bu iki submodule'ü başlatan ve mevcut hazırlık betiğini Godot import/export öncesinde çalıştıran adım eklendi.
- CSV import uyarılarının kaynağı `docs/world/INTERACTIVE_WORLD_ASSET_REGISTER.csv` dosyasıydı; bu bir localization tablosu değil, tasarım/asset lisans envanteridir. Oyun deposunda `docs/world/.gdignore` eklendi; dosya Git'te ve Python testleri için korunuyor, Godot runtime import taramasının dışında kalıyor.
- Windows launcher workflow'undaki `actions/checkout` v4 SHA'sı, Node 24 kullanan v5'in sabit commit SHA'sı `fbc6f3992d24b796d5a048ff273f7fcc4a7b6c09` ile değiştirildi. Böylece run logundaki Node 20 deprecation uyarısı kaynak düzeyinde ele alındı.
- Portal workflow kaynak commit'i: `50e30d562123f1d9b6886983f84885e219e61ade`. Oyun deposunda `docs/world/.gdignore` commit'i `f05551410a7ceb5f4f66c72736ec0c8c58de94c0`; `PROJECT_MEMORY.md` kaydı `a160d217f78b0b7d576c9aa10aeb2703a846d428`.
- Bu değişikliklerden sonra Actions çalıştırılmadı. Eklenti staging, CSV uyarısının kaybolması ve Node 24 adımı yalnızca bir sonraki açıkça yetkilendirilmiş `PİPELİNE BAŞLAT` çalışmasında doğrulanabilir. Export ZIP'i/launcher hâlâ otomatik yayımlanmıyor; workflow runner üzerinde doğruluyor.
