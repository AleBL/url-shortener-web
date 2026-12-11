import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { controlFrame } from "../components/headerControls";
import { useI18n } from "../i18n/useI18n";
import {
  applyTheme,
  DARK_QUERY,
  pageTheme,
  readSavedTheme,
  saveTheme,
  syncThemeColor,
  type Theme,
} from "./theme";

/**
 * One button that flips between light and dark. It names and shows the
 * theme it switches to (a moon on the light page), so the label always
 * describes what a press does.
 */
export function ThemeSwitch() {
  const { t } = useI18n();
  const [theme, setTheme] = useState<Theme>(pageTheme);

  useEffect(() => {
    // A saved choice also decides the colour of the browser bar.
    if (readSavedTheme()) {
      syncThemeColor();
      return;
    }
    // Until the person picks a theme, the page follows the system, live.
    const media = window.matchMedia?.(DARK_QUERY);
    if (!media) return;
    const follow = () => {
      if (readSavedTheme()) return;
      const next = media.matches ? "dark" : "light";
      applyTheme(next);
      setTheme(next);
    };
    media.addEventListener("change", follow);
    return () => media.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    saveTheme(next);
    applyTheme(next);
    syncThemeColor();
    setTheme(next);
  }

  const label = theme === "dark" ? t.themeToLight : t.themeToDark;
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex size-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink ${controlFrame}`}
    >
      <Icon aria-hidden="true" className="size-[1.125rem]" />
    </button>
  );
}
