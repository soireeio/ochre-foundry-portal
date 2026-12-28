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
- Paket önce staging klasörüne açılır; doğrulama sonrası kurulum dizini değiştirilir. Önceki kurulum rollback için saklanır.
- İlk sürüm yalnızca tam ZIP paketini destekler; delta ve Android istemcisi kapsam dışıdır.

## Üretim öncesi engeller

Gerçek Windows Godot export EXE adı/klasör yapısı doğrulanmadı. Bu nedenle manifest `entryExecutable` alanı null'dur ve henüz kurulum yapılamaz. Ed25519 anahtar çifti oluşturulmalı; özel anahtar güvenli tutulmalı, açık anahtar launcher içine gömülmeli ve manifest imzalanmalıdır.
