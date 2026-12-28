# Ochre ID — e-posta bağımsız hesap akışı

## Tasarım
Yeni Ochre ID hesapları kullanıcı adı ve parola ile açılır. Kayıt, giriş ve parola kurtarma işlemleri e-posta veya SMS göndermez. Yeni Auth kullanıcılarının teknik e-posta alanı, teslimat için kullanılmayan ayrılmış .invalid alan adındaki dahili bir takma addır; oyuncuya gösterilmez. Bu kullanıcılar app_metadata.auth_mode=ochre_username_password ve email_is_synthetic=true ile işaretlenir; email_confirmed_at alanı gerçek bir e-posta adresinin sahiplik kanıtı olarak yorumlanmamalıdır. Eski hesaplar aktif oturumları üzerinden kullanıcı adı/parola ekleyebilir. Mevcut Auth user ID ve ona bağlı oyun verileri korunur.

## Güvenlik
- Parola yalnızca Supabase Auth tarafından hash'lenip yönetilir; istemci veya profil tablosunda saklanmaz.
- Kullanıcı adı eşlemesi, kurtarma kodu hash'leri ve hız sınırı kayıtları RLS açık, istemci rollerine kapalı tablolarda tutulur. Yalnızca Edge Function service role erişebilir.
- Kurtarma kodları 20 karakterlik yüksek entropili, tek kullanımlık kodlardır. Sunucuda yalnızca SHA-256 özeti saklanır ve kod tüketimi atomiktir.
- Kayıt, giriş, kurtarma ve kod üretme uçlarında temel hız sınırlaması bulunur. Oturum belirteçleri HTTPS yanıtıyla istemciye aktarılır.
- E-posta/telefon doğrulaması olmadığı için gerçek kimlik veya iletişim adresi sahipliği doğrulanmaz.

## Oyuncu kurtarma
Kullanıcı adı ve parola farklı cihazlardan giriş için yeterlidir. Parola unutulursa tek kullanımlık kurtarma kodlarından biriyle yenilenir. Parola ve tüm kurtarma kodları kaybedilirse e-posta/telefon kanalı olmadığı için hesap kurtarılamaz. Kodlar yalnızca bir kez gösterilir; yeni kod grubu önceki kullanılmamış kodları geçersiz kılar.

## Eski hesaplar
Mevcut iki Supabase Auth kullanıcısı otomatik değiştirilmez veya silinmez. Aktif oturumla Passport güvenlik alanından kullanıcı adı ve parola eklenebilir. E-posta/parola ile giriş eski hesaplar için geçiş seçeneği olarak kalır. Yalnızca magic-link kullanmış, oturumu kapanmış ve önceden parola belirlememiş hesaplar SMTP düzeltilmeden geçiş yapamayabilir.

## Dağıtım
Migration ve Edge Function kaynakları PR #13 dalına eklenmiştir. Üretim Supabase şemasına henüz uygulanmadı ve fonksiyon deploy edilmedi. PR merge, Cloudflare production deploy ve GitHub Actions başlatılmadı.
