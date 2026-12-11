import { useRef, useState } from "react";
import { HistoryList } from "./components/HistoryList";
import { ShortenForm, type ShortenFormHandle } from "./components/ShortenForm";
import { APP_NAME } from "./config";
import { useHistory } from "./hooks/useHistory";
import { LanguageSwitch } from "./i18n/LanguageSwitch";
import { useI18n } from "./i18n/useI18n";

// One column for header and content: 64rem of content plus its padding.
const column = "mx-auto w-full max-w-272 px-5 sm:px-8";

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
      <header className={`${column} flex items-center justify-between py-4`}>
        <span className="text-xl font-bold tracking-[-0.01em]">{APP_NAME}</span>
        <LanguageSwitch />
      </header>

      <main className={`${column} flex-1 pt-8 pb-20 sm:pt-14`}>
        <h1 className="text-[2.125rem] leading-[1.08] font-bold tracking-[-0.02em] text-balance sm:text-5xl">
          {t.title}
        </h1>
        <p className="mt-3 text-lg text-pretty text-muted">{t.subtitle}</p>

        <ShortenForm
          ref={form}
          history={history.items}
          onShortened={history.add}
          onResult={setOnTicket}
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
