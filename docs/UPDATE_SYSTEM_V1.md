# KOKVARA OATH — ortak güncelleme sözleşmesi (v1)

**Durum: TASLAK / üretim güncellemesi için henüz etkin değil.**

Bu depo, resmî siteyi ve ortak güncelleme manifestini barındırır. Manifestin herkese açık adresi:

`https://kokvara-oath.pages.dev/data/update-manifest.json`

Oyun kaynak kodu `soireeio/Kokvara-Oath` deposunda kalır. İndirilebilir imzalı paketler `soireeio/Veyrath-Web` GitHub Releases alanında tutulur. Yeni depo oluşturulmaz.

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
5. Oyun kapalıyken kurulum yapar. Mevcut kurulumu doğrudan parçalamaz; staging doğrulandıktan sonra atomik dizin/değişim adımı uygular ve önceki sürümü rollback için korur.
6. Başarılı açılış doğrulanana kadar rollback verisini silmez. Ağ kesintisi veya doğrulama hatasında mevcut kurulum çalışır durumda kalır.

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
- Gerçek Godot Windows export EXE adı/klasör yapısı henüz doğrulanmadığından manifest `entryExecutable` değeri null kalır.
