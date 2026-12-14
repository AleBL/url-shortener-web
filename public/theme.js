// Puts the theme on <html> before the first paint, so a saved dark choice
// never flashes light. A plain file from the same origin, because the
// production CSP (default-src 'self') blocks inline scripts. The key must
// match THEME_STORAGE_KEY in src/theme/theme.ts.
(function () {
  var theme = null;
  try {
    theme = window.localStorage.getItem("url-shortener:theme");
  } catch {
    // Storage blocked: fall back to the system preference.
  }
  if (theme !== "light" && theme !== "dark") {
    var dark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme = dark ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
})();
