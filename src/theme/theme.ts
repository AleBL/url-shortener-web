export const THEME_STORAGE_KEY = "url-shortener:theme";

export const DARK_QUERY = "(prefers-color-scheme: dark)";

export type Theme = "light" | "dark";

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

/** The person's explicit choice, if they ever made one. */
export function readSavedTheme(): Theme | undefined {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(saved) ? saved : undefined;
  } catch {
    // Storage blocked (private mode, disabled cookies): nothing to restore.
    return undefined;
  }
}

export function saveTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Without storage the choice only lasts until the page reloads.
  }
}

export function systemTheme(): Theme {
  return window.matchMedia?.(DARK_QUERY).matches ? "dark" : "light";
}

/** The theme on <html>, which public/theme.js sets before the first paint. */
export function pageTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  return isTheme(current) ? current : (readSavedTheme() ?? systemTheme());
}

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}

/**
 * Points the browser's theme-color at the page's ground. The tags in
 * index.html follow the system; once the person picks a theme, the browser
 * bar follows that choice instead.
 */
export function syncThemeColor(): void {
  const ground = getComputedStyle(document.documentElement)
    .getPropertyValue("--ground")
    .trim();
  if (!ground) return;
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    meta.setAttribute("content", ground);
  }
}
