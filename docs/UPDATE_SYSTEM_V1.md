# KOKVARA OATH — ortak güncelleme sözleşmesi (v1)

**Durum: TASLAK / üretim güncellemesi için henüz etkin değil.**

Bu depo, resmî siteyi ve ortak güncelleme manifestini barındırır. Manifestin herkese açık adresi:

`https://ochre-foundry.pages.dev/data/update-manifest.json`

Oyun kaynak kodu `soireeio/Kokvara-Oath` deposunda kalır. İndirilebilir imzalı oyun paketleri `soireeio/Kokvara-Oath` GitHub Releases alanında tutulur. Manifest ve launcher kaynakları bu portal deposunda kalır. Yeni depo oluşturulmaz.

## Manifest sözleşmesi

- `schemaVersion`: istemcinin okuyacağı sözleşme sürümü.
- `productId`: sabit ürün kimliği; `kokvara-oath`.
- `channels.stable.latestVersion`: kararlı sürüm. Henüz resmî paket olmadığı için şu anda `null`.
- `minimumLauncherVersion`: paketi uygulayabilecek en düşük launcher sürümü.
- `platforms.windows-x64`: Windows x64 tam paket ve isteğe bağlı delta paketleri.
- `platforms.android-arm64`: Android ARM64 APK, paket kimliği, versionCode ve minSdk bilgileri.
- Her `asset` alanı yayımlanmadan önce `url`, `fileName`, `sizeBytes` ve `sha256` içermelidir. SHA-256 değeri 64 küçük harfli hexadecimal karakterdir.
- Delta paketi yalnızca `fromVersion` kurulu sürümle birebir eşleştiğinde uygulanır. Uyuşmazlıkta tam paket kullanılır.
- Boş/null asset alanları “yayın yok” demektir; istemci indirme veya kurulum başlatmaz.

## İstemci davranışı

### Windows launcher

1. HTTPS üzerinden manifesti alır; ETag/Last-Modified ile gereksiz indirmeleri önler.
2. Ürün kimliği, şema sürümü, kanal, sürüm ve platform uyumluluğunu doğrular.
3. İndirmeyi geçici dosyaya yapar; dosya boyutunu ve SHA-256 özetini doğrular.
4. Delta varsa yalnızca tam eşleşen taban sürümde, ayrı staging dizininde uygular; sonuç doğrulanmazsa tam pakete döner.
5. Oyun kapalıyken kurulum yapar. Mevcut kurulumu doğrudan parçalamaz; staging doğrulandıktan sonra dizin değişimi uygular ve önceki sürümü ilk oyun oturumu doğrulaması için korur.
6. İlk oyun oturumu sona erdiğinde kullanıcıdan sürümün sorunsuz açıldığına dair onay ister. Onay yedeği temizler; başarısızlık yanıtı önceki sürümü geri yükler. İndirme/doğrulama hatasında mevcut kurulum değişmeden kalır.

### Android

- Android'de sessiz APK kurulumu varsayılmaz. Normal APK dağıtımında Android Package Installer kullanıcı onayı ve cihazın “bilinmeyen uygulama yükleme” izni gerekebilir.
- Google Play dağıtımı tercih edilirse güncellemeyi Play Store yönetir; uygulama içinden mağaza güncelleme akışı açılır.
- APK güncellemesinde applicationId/packageName, imza sertifikası ve versionCode sürekliliği korunmalıdır. İmza uyuşmazlığında kurulum önerilmez.

## Güvenlik kapısı — üretimden önce zorunlu

SHA-256, indirilen dosyanın bozulmasını tespit eder; tek başına yayıncının kimliğini kanıtlamaz. Üretim launcher'ı etkinleştirilmeden önce:

- Manifest Ed25519 ile imzalanmalı; launcher içine gömülü güvenilir açık anahtarla imza doğrulanmalı.
- İmzalı manifestteki her paket SHA-256 ve boyut doğrulamasından geçmeli.
- HTTPS, ürün kimliği, platform, kanal, sürüm düşürme koruması ve paket imza sürekliliği kontrol edilmeli.
- İmza veya hash doğrulaması başarısızsa kurulum kesinlikle durdurulmalı.

Bu depo değişikliği yalnızca veri sözleşmesini ve yayın noktasını hazırlar. Windows launcher, Android istemci entegrasyonu, imzalama anahtarı üretimi, paket üretimi ve gerçek cihaz testleri bu commit ile tamamlanmış sayılmaz.


## Windows launcher prototipi (2026-12-28)

İlk Windows x64 WPF launcher kaynakları `launcher/windows/` altındadır. .NET 8, ayrı bir platformdan bağımsız Core kütüphanesi ve xUnit test projesi kullanılır.

- Manifest ham JSON baytları `update-manifest.json.sig` Base64 Ed25519 imzasıyla doğrulanır; açık anahtar launcher içine gömülmelidir.
- İmza anahtarı henüz oluşturulmadı/yerleştirilmediği için launcher fail-closed durumundadır; imza yokken indirme/kurulum çalışmaz.
- Windows tam paket biçimi ZIP'tir. Paket boyutu, SHA-256, HTTPS, güvenli arşiv yolları ve beklenen oyun EXE yolu doğrulanır.
- Kurulum staging dizininde hazırlanır; mevcut kurulum yedeklenerek dizin değişimi yapılır. Önceki sürüm rollback için saklanır.
- İlk prototip delta paketleri ve Android istemcisini uygulamaz.
- Oyun deposunda Windows Desktop x86_64 export preset'i tanımlıdır; beklenen çıktı `build/KokvaraOath.exe` ve `build/KokvaraOath.pck` dosyalarıdır. PCK harici tutulur; Windows kod imzası ve antivirüs uyumluluğu için EXE içine gömülmez. Dağıtım ZIP'inin kökünde EXE ve PCK birlikte bulunur. Gerçek export çalıştırılıp doğrulanana kadar manifest `entryExecutable` değeri null kalır.


## 2026-12-28 — Windows export ve ilk açılış rollback entegrasyonu

- Oyun deposu `soireeio/Kokvara-Oath` içinde Godot 4.3 `Windows Desktop` x86_64 export preset'i eklendi. Beklenen tek dosyalı export yolu `build/KokvaraOath.exe`; `binary_format/embed_pck=true` ile PCK EXE içine gömülür. Preset kaynakta mevcut olsa da Godot export henüz çalıştırılmadı; gerçek EXE adı, boyutu ve Windows çalışma zamanı doğrulanmış değildir.
- Launcher kurulum state'i önceki kurulumun yedek dizin adını saklar. Yeni sürümün ilk oyun oturumu kapandığında kullanıcıya sürümün başarılı açılıp açılmadığı sorulur: onay yedeği temizler, başarısızlık önceki sürüme güvenli dizin değişimiyle geri döner.
- Otomatik test kaynaklarına başarılı rollback, sağlıklı sürüm onayıyla yedek temizliği ve geçersiz pakette mevcut kurulumun korunması senaryoları eklendi. .NET SDK/Windows ortamı bulunmadığından testler ve WPF derlemesi çalıştırılmadı.
- Ed25519 yayın anahtarı henüz oluşturulmadı ve güvenli bir GitHub Actions secret yazma aracı bu oturumda mevcut değil. Özel anahtar repoya konulmayacak; launcher fail-closed kalır. Manifestte `latestVersion`, Windows `asset` ve `entryExecutable` alanları null'dur; gerçek paket doğrulanmadan yayın etkinleştirilmez.
- Durum: **DEVAM EDİYOR**. Kalan zorunlu işler: yayın özel anahtarının güvenli owner-controlled secret olarak kurulması, gerçek Godot Windows export'unun doğrulanması, imzalı manifest/paket yayımlanması, Windows derleme ve uçtan uca kurulum/açılış/rollback testleri.


### Windows export komutu (kaynak yapılandırması)

Oyun deposunda `Windows Desktop` preset'i `build/KokvaraOath.exe` çıktısını hedefler. Export öncesinde hedef klasör oluşturulmalıdır:

```powershell
New-Item -ItemType Directory -Force build | Out-Null
godot --headless --path . --export-release "Windows Desktop" build/KokvaraOath.exe
```

Bu komut henüz çalıştırılmadı; Godot 4.3 Windows export template'i ve gerçek Windows çıktısı doğrulanmayı bekliyor.


## Manuel Windows doğrulama workflow'u

`.github/workflows/windows-launcher-validation.yml` yalnızca `workflow_dispatch` ile çalışır; push, pull request, Cloudflare deploy veya release tetiklemez. Windows Server 2022 runner üzerinde sabit Godot 4.3 editor/export template paketlerini indirir, oyun deposunu klonlar, Windows x64 EXE+PCK export eder, ZIP boyut/SHA-256 bilgisini workflow özetine yazar, .NET 8 xUnit testlerini çalıştırır ve launcher'ı win-x64 self-contained olarak yayımlar.

Bu doğrulama workflow'u **artifact yüklemez, GitHub Release yayımlamaz ve manifesti değiştirmez**. Böylece imza anahtarı ve gerçek paket kabul kapıları tamamlanmadan public download açılamaz. Workflow bu commitlerde çalıştırılmadı; çalıştırma için kullanıcının açık `PİPELİNE BAŞLAT` komutu gerekir.


## 2026-12-28 — Ochre Foundry portal alan adına geçiş ve otomatik başlangıç denetimi

- Ortak manifestin yayın adresi yeni kurumsal portal köküne taşındı: `https://ochre-foundry.pages.dev/data/update-manifest.json`. Manifest dosyası `site/data/update-manifest.json` altında kalır; oyun sayfası `/games/kokvara-oath/` altında bağımsızdır.
- Windows launcher artık açılışta otomatik güncelleme denetimi başlatır. İmza anahtarı yapılandırılmamışsa fail-closed kalır; indirme/kurulum butonları etkinleşmez ve kullanıcıya bunun nedeni gösterilir. İmzalı manifest ve doğrulanmış paket yayımlandığında yeni sürüm otomatik tespit edilir; kullanıcı kurulum eylemini başlatır.
- Manuel “Güncellemeleri denetle” akışı korunmuştur. Launcher manifest ve paket doğrulaması, tam ZIP kurulumu, staging, rollback ve ilk açılış sağlığı doğrulamasını kullanmaya devam eder.
- Bu kaynak değişikliği otomatik denetim davranışını hazırlar; gerçek launcher build/test, Godot Windows export, paket üretimi, Ed25519 anahtar kurulumu, imzalı manifest/release ve gerçek cihaz testi henüz yapılmadı. Manifestteki Windows ve Android paket alanları null kalır; kamuya açık indirme açılmaz.
