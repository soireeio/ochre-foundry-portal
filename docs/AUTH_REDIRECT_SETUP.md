# Ochre ID — AUTH_REDIRECT_URL ve Supabase yönlendirme kurulumu

Bu belge, kurumsal portal geçişi için gerekli Auth yönlendirme ayarlarını ve doğrulama sırasını kaydeder.

## Mevcut kaynak davranışı

- site/assets/ochre-id.js, magic-link, parola sıfırlama ve e-posta değiştirme akışlarında yönlendirme adresini tarayıcının mevcut origin'inden üretir: new URL("/account/", window.location.origin).toString().
- Dolayısıyla mevcut statik site kaynak kodunda AUTH_REDIRECT_URL adlı bir ortam değişkeni okunmuyor. Cloudflare Pages'e böyle bir değişken eklemek, kod onu okumadığı için tek başına davranışı değiştirmez.
- Üretim hedefi: https://ochre-foundry.pages.dev/account/.
- PR preview hedefi: https://migration-preview.ochre-foundry.pages.dev/account/.
- Kullanıcı, üretim URL'sini Supabase Auth Redirect URLs listesine eklediğini bildirdi. Entegrasyon Auth URL yapılandırmasını okuyamadığından bu kayıt bağımsız olarak doğrulanmış değildir.

## Supabase Dashboard adımları

1. Supabase Dashboard'da Ochre Foundry projesini aç.
2. Authentication → URL Configuration bölümüne git.
3. Site URL değerini https://ochre-foundry.pages.dev olarak ayarla. Site URL, e-posta şablonlarının ve açıkça redirect verilmeyen Auth akışlarının varsayılan origin'idir.
4. Redirect URLs listesinde aşağıdaki tam adreslerin bulunduğunu doğrula:
   - https://ochre-foundry.pages.dev/account/
   - https://migration-preview.ochre-foundry.pages.dev/account/
5. Farklı Cloudflare Pages preview alt alan adları kullanılacaksa, yalnızca proje alt alan adıyla sınırlı bir wildcard kuralı eklenebilir: https://*.ochre-foundry.pages.dev/account/. Tam URL kayıtları daha dar kapsamlıdır; wildcard eklemek zorunlu değildir.
6. Desktop uygulamasında özel URI callback ile e-posta girişi etkinleştirilecekse ayrıca com.ochrefoundry.platform://auth/callback kaydını ekle. Bu callback yalnızca ilgili istemci akışı gerçekten kullanılıyorsa eklenmelidir.
7. Magic link / confirmation e-posta şablonlarını kontrol et. Özel redirect parametresini korumak için şablonun Supabase tarafından sağlanan redirect hedefini kullandığını doğrula; sabit Site URL'ye zorlayan bağlantı kullanma.
8. Değişiklikleri kaydet. Mevcut üretim kaydını silme veya başka callback kayıtlarını değiştirme.

## AUTH_REDIRECT_URL kararı

Şu anki kod için Cloudflare Pages ortam değişkeni tanımlamak gerekmiyor; istemci aktif origin'i kullandığından aynı kod production ve preview ortamında kendi doğru /account/ adresini üretir. Gelecekte sabit bir yapılandırma değişkenine geçilirse:
- değişkenin build-time mı runtime mı okunacağı açıkça kararlaştırılmalı;
- production ve preview için ayrı değerler kullanılmalı;
- kaynak kodu ve deployment pipeline bu değişkeni gerçekten tüketmeden Dashboard'a eklenmemeli;
- hiçbir Supabase secret veya service-role anahtarı istemci tarafı değişkene konulmamalı.

## Kabul testi

1. Preview dağıtımından sonra /account/ sayfasını aç.
2. Test e-posta adresiyle magic-link iste.
3. E-postadaki bağlantının preview /account/ adresine geri döndüğünü doğrula.
4. Oturumun kurulduğunu, sayfanın doğru kullanıcı durumuna geçtiğini ve tarayıcı konsolunda redirect hatası olmadığını kontrol et.
5. Parola sıfırlama ve e-posta değiştirme doğrulama bağlantılarının da doğru /account/ adresine döndüğünü test et.
6. Production domain için gerçek e-posta round-trip testini ayrıca yap. Preview testi production Auth akışının doğrulandığı anlamına gelmez.

Bu doküman yapılandırma planıdır; Supabase Dashboard ayarlarını bu commit değiştirmez ve canlı Auth davranışını doğruladığını iddia etmez.
