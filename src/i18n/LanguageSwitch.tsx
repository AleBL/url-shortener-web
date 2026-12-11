import { controlFrame } from "../components/headerControls";
import { LOCALE_LABELS, LOCALES } from "./messages";
import { useI18n } from "./useI18n";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={`flex items-center gap-[3px] p-[3px] ${controlFrame}`}
    >
      {LOCALES.map((option) => {
        const active = option === locale;
        const { short, name } = LOCALE_LABELS[option];
        return (
          // The name keeps the visible "PT" first, so voice control can still
          // say what it sees. The chosen language sits on a scrap of ticket
          // stock; the ::before stretches each target to 44 px tall.
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={active}
            onClick={() => setLocale(option)}
            className="relative inline-flex h-9 min-w-11 items-center justify-center rounded-[3px] px-2.5 text-sm font-semibold text-muted transition-colors before:absolute before:inset-x-0 before:-inset-y-1 hover:text-ink aria-pressed:bg-stock aria-pressed:text-stock-ink"
          >
            {short} <span className="sr-only">{name}</span>
          </button>
        );
      })}
    </div>
  );
}
