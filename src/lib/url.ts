// Same limit as the API, which measures the URL in bytes, not characters.
export const MAX_URL_BYTES = 2048;

// "letters:" counts as a scheme unless a digit follows the colon, so
// "go.dev:8080" stays a host with a port while "mailto:a@b.com" keeps its
// scheme and fails validation.
const SCHEME = /^[a-z][a-z\d+.-]*:(?!\d)/i;

/** Trims the input and adds https:// when the user typed no scheme. */
export function normalizeUrl(input: string): string {
  const trimmed = input.trim();
  if (trimmed === "" || SCHEME.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/** Checks a normalized URL against the same rules the API applies. */
export function validateUrl(url: string): boolean {
  if (new TextEncoder().encode(url).length > MAX_URL_BYTES) return false;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return false;
  }

  // Requires a dotted hostname, which rejects bare words such as "abc" that
  // normalization would otherwise turn into https://abc.
  return parsed.hostname.split(".").filter(Boolean).length >= 2;
}

/** True for an absolute http(s) URL, the only kind the UI renders as a link. */
export function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

// Bidirectional control characters can make a decoded URL read differently
// from where it points, so they never reach the screen.
const BIDI_CONTROLS = /[‪-‮⁦-⁩]/g;

/**
 * For display only: decodes %-escapes so "S%C3%A3o_Paulo" reads "São_Paulo".
 * Reserved characters stay encoded, and malformed input comes back as is.
 */
export function readableUrl(url: string): string {
  let decoded: string;
  try {
    decoded = decodeURI(url);
  } catch {
    decoded = url;
  }
  return decoded.replace(BIDI_CONTROLS, "");
}

/**
 * How a URL is shown everywhere on the page: readable, without "https://".
 * "http://" stays, because an unencrypted destination is worth seeing.
 */
export function displayUrl(url: string): string {
  return readableUrl(url).replace(/^https:\/\//i, "");
}

/**
 * Splits a short link into the part every link shares and the code that
 * tells it apart: "https://x.com/aZ3kP9" gives "x.com/" and "aZ3kP9".
 */
export function splitShortUrl(shortUrl: string): {
  host: string;
  code: string;
} {
  const display = displayUrl(shortUrl).replace(/^http:\/\//i, "");
  const cut = display.lastIndexOf("/") + 1;
  if (cut <= 0 || cut === display.length) return { host: "", code: display };
  return { host: display.slice(0, cut), code: display.slice(cut) };
}
