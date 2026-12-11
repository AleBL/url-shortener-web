import { useRef, useState } from "react";
import { HistoryList } from "./components/HistoryList";
import { ShortenForm, type ShortenFormHandle } from "./components/ShortenForm";
import { APP_NAME } from "./config";
import { useHistory } from "./hooks/useHistory";
import { LanguageSwitch } from "./i18n/LanguageSwitch";
import { useI18n } from "./i18n/useI18n";
import { ThemeSwitch } from "./theme/ThemeSwitch";

// Header and content share one column: 64rem of content plus its padding,
// widening from xl, where the page splits in two (see counter-grid).
const column = "mx-auto w-full max-w-272 px-5 sm:px-8 xl:max-w-352 xl:px-12";

export default function App() {
  const { t } = useI18n();
  const history = useHistory();
  const form = useRef<ShortenFormHandle>(null);
  const [onTicket, setOnTicket] = useState<string>();

  // The Clear button disappears with the list; without this, focus would
  // drop to the page and keyboard users would lose their place.
  function clearHistory() {
    history.clear();
    form.current?.focusInput();
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header
        className={`${column} flex items-center justify-between gap-4 py-4`}
      >
        <span className="text-xl leading-tight font-bold tracking-[-0.01em]">
          {APP_NAME}
        </span>
        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <ThemeSwitch />
        </div>
      </header>

      <main
        className={`${column} pt-8 pb-20 sm:pt-14 xl:counter-grid xl:pt-20`}
      >
        <ShortenForm
          ref={form}
          history={history.items}
          onShortened={history.add}
          onResult={setOnTicket}
          intro={
            <>
              <h1 className="text-[2.125rem] leading-[1.08] font-bold tracking-[-0.02em] text-balance sm:text-5xl xl:text-[clamp(3.25rem,4.1vw,3.75rem)] xl:leading-[1.04]">
                {t.title}
              </h1>
              <p className="mt-3 text-lg text-pretty text-muted xl:mt-4 xl:text-xl">
                {t.subtitle}
              </p>
            </>
          }
        />
        <HistoryList
          items={history.items}
          onClear={clearHistory}
          hide={onTicket}
        />
      </main>
    </div>
  );
}
