# Ochre Foundry Launcher — Windows

Windows x64 için .NET 8 WPF launcher prototipi. Güncelleme çekirdeği ayrı ve platformdan bağımsız bir .NET kütüphanesidir.

## Windows üzerinde çalıştırma

```powershell
dotnet test .\KokvaraLauncher.sln
dotnet run --project .\src\KokvaraLauncher\KokvaraLauncher.csproj
```

## Güvenlik

- Yalnızca HTTPS manifest ve paket adresleri kabul edilir.
- Manifest ham baytları, `update-manifest.json.sig` dosyasındaki Base64 Ed25519 imzasıyla doğrulanır.
- Güvenilir açık anahtar kaynak koda gömülmeden indirme ve kurulum kilitlidir (fail-closed).
- Paket boyutu ve SHA-256 doğrulanır; ZIP path traversal engellenir.
- Paket önce staging klasörüne açılır; doğrulama sonrası kurulum dizini değiştirilir. Önceki kurulum ilk oyun oturumu doğrulanana kadar saklanır.
- İlk oyun oturumu kapandığında launcher kullanıcıya sürümün başarılı açılıp açılmadığını sorar. Onay eski yedeği siler; başarısızlık yanıtı önceki sürüme geri döner.
- İlk sürüm yalnızca tam ZIP paketini destekler; delta ve Android istemcisi kapsam dışıdır.

## Üretim öncesi engeller

Oyun deposuna Godot 4.3 `Windows Desktop` x86_64 export preset'i eklendi; beklenen tek dosyalı çıktı `build/KokvaraOath.exe`. Gerçek export henüz çalıştırılmadığı için EXE/çalışma zamanı doğrulanmadı ve manifest `entryExecutable` alanı hâlâ null'dur. Ed25519 anahtar çifti oluşturulmalı; özel anahtar güvenli tutulmalı, açık anahtar launcher içine gömülmeli ve manifest imzalanmalıdır.
