export function classifyAuthError(error = {}) {
  const detail = String(error.message || "");
  const code = String(error.code || "");
  const status = Number(error.status || 0);
  if (/redirect.*(not allowed|allowlist)|not authorized.*redirect/i.test(detail)) return "redirect";
  if (status === 429 || /rate.?limit|too many requests|over_email_send_rate_limit/i.test(detail + " " + code)) return "rate_limit";
  if (status >= 500 || /unexpected_failure|smtp|email.*send/i.test(detail + " " + code)) return "email_service";
  return "generic";
}

const messages = {
  redirect: {
    tr: "Giriş yönlendirme adresi Supabase izin listesinde değil. https://ochre-foundry.pages.dev/account/ adresi izinli URL olarak eklenmeli.",
    en: "The sign-in redirect is not allowlisted. Add https://ochre-foundry.pages.dev/account/ to the Supabase Auth redirect URLs."
  },
  rate_limit: {
    tr: "Çok kısa sürede fazla e-posta isteği gönderildi. Birkaç dakika bekleyip tekrar dene.",
    en: "Too many email requests were made. Wait a few minutes and try again."
  },
  email_service: {
    tr: "E-posta sunucusu giriş bağlantısını gönderemedi. Stüdyo e-posta gönderim ayarları düzeltilene kadar giriş bağlantısı ulaşmayacak.",
    en: "The email server could not send your sign-in link. Sign-in email delivery is unavailable until the studio mail settings are repaired."
  },
  generic: {
    tr: "Giriş bağlantısı gönderilemedi. E-posta adresini kontrol edip tekrar dene.",
    en: "The sign-in link could not be sent. Check the email address and try again."
  }
};

export function authErrorMessage(category, locale = "tr") {
  return (messages[category] || messages.generic)[locale === "en" ? "en" : "tr"];
}
