import { LinkIcon } from "lucide-react";
import { useRef } from "react";
import { HistoryList } from "./components/HistoryList";
import { ShortenForm, type ShortenFormHandle } from "./components/ShortenForm";
import { APP_NAME } from "./config";
import { useHistory } from "./hooks/useHistory";
import { LanguageSwitch } from "./i18n/LanguageSwitch";
import { useI18n } from "./i18n/useI18n";

export default function App() {
  const { t } = useI18n();
  const history = useHistory();
  const form = useRef<ShortenFormHandle>(null);

  // The Clear button disappears with the list; without this, focus would
  // fall back to the page and keyboard users would lose their place.
  function clearHistory() {
    history.clear();
    form.current?.focusInput();
  }

  return (
    <div className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-1/2 -z-10 h-80 w-3xl max-w-[150vw] -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl dark:bg-violet-500/15"
      />

      <header className="mx-auto flex w-full max-w-160 items-center justify-between px-4 py-3 sm:px-6">
        <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-violet-600 text-white shadow-sm dark:bg-violet-400 dark:text-zinc-950">
            <LinkIcon aria-hidden="true" className="size-4" strokeWidth={2.5} />
          </span>
          {APP_NAME}
        </span>
        <LanguageSwitch />
      </header>

      <main className="mx-auto w-full max-w-160 flex-1 px-4 pt-16 pb-24 sm:px-6 sm:pt-24">
        <div className="text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 text-base text-pretty text-zinc-600 sm:text-lg dark:text-zinc-400">
            {t.subtitle}
          </p>
        </div>

        <ShortenForm
          ref={form}
          history={history.items}
          onShortened={history.add}
        />
        <HistoryList items={history.items} onClear={clearHistory} />
      </main>
    </div>
  );
}
