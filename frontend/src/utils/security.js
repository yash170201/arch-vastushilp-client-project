// Small helpers that keep untrusted data (API responses, URLs) from doing harm.

// Allow only normal web addresses and same-site paths. Anything else, such as
// `javascript:` or `data:` URLs, is dropped. Returns "" when the URL is unsafe.
export function safeUrl(value) {
  if (typeof value !== "string") return "";

  const url = value.trim();

  // Same-site path like /media/photo.jpg (but not protocol-relative //host)
  if (url.startsWith("/") && !url.startsWith("//")) return url;

  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.href
      : "";
  } catch {
    return "";
  }
}

// Remove control characters and cap the length of text typed by a visitor.
export function cleanInput(value, maxLength = 1000) {
  // Keep tab, newline and carriage return; drop every other control character.
  const kept = Array.from(String(value ?? "")).filter((char) => {
    const code = char.charCodeAt(0);
    return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
  });

  return kept.join("").slice(0, maxLength);
}
