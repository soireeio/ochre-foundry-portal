const RANGE_ENDPOINT = "https://api.pwnedpasswords.com/range/";
const USER_AGENT = "Ochre-ID/1.0";
const MAX_RESPONSE_BYTES = 262144;

export async function isPwnedPassword(password, fetchImpl = fetch) {
  if (typeof password !== "string") throw new TypeError("password_must_be_string");

  const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(password));
  const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
  const prefix = hash.slice(0, 5);
  const suffix = hash.slice(5);

  let response;
  try {
    response = await fetchImpl(RANGE_ENDPOINT + prefix, {
      method: "GET",
      headers: {
        "Add-Padding": "true",
        "User-Agent": USER_AGENT,
      },
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    throw new Error("password_check_unavailable");
  }

  if (!response.ok) throw new Error("password_check_unavailable");

  let body;
  try {
    const declaredLength = Number(response.headers.get("content-length") || 0);
    if (declaredLength > MAX_RESPONSE_BYTES) throw new Error("response_too_large");
    body = await response.text();
  } catch {
    throw new Error("password_check_unavailable");
  }
  if (new TextEncoder().encode(body).length > MAX_RESPONSE_BYTES) {
    throw new Error("password_check_unavailable");
  }

  const lines = body.trim().split(/\r?\n/).filter(Boolean);
  if (!lines.length) throw new Error("password_check_unavailable");

  let compromised = false;
  for (const line of lines) {
    const match = /^([A-F0-9]{35}):([0-9]+)$/i.exec(line.trim());
    if (!match) throw new Error("password_check_unavailable");
    if (match[1].toUpperCase() === suffix && Number(match[2]) > 0) compromised = true;
  }
  return compromised;
}
