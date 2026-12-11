import { Fragment } from "react";
import { LOCALE_LABELS, LOCALES } from "./messages";
import { useI18n } from "./useI18n";

export function LanguageSwitch() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className="flex items-center"
    >
      {LOCALES.map((option, index) => {
        const active = option === locale;
        const { short, name } = LOCALE_LABELS[option];
        return (
          <Fragment key={option}>
            {index > 0 && (
              <span aria-hidden="true" className="text-edge">
                |
              </span>
            )}
            {/* The name keeps the visible "PT" first, so voice control can
                still say what it sees. */}
            <button
              type="button"
              lang={option}
              aria-pressed={active}
              onClick={() => setLocale(option)}
              className="min-h-11 min-w-11 rounded-sm px-2 text-[0.9375rem] font-medium text-muted decoration-2 underline-offset-[6px] transition-colors hover:text-ink aria-pressed:font-bold aria-pressed:text-ink aria-pressed:underline"
            >
              {short} <span className="sr-only">{name}</span>
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}
