import {
  CircleAlert,
  Hourglass,
  LoaderCircle,
  ServerCrash,
  TimerOff,
  WifiOff,
} from "lucide-react";
import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
  type Ref,
} from "react";
import type { Messages } from "../i18n/messages";
import { useI18n } from "../i18n/useI18n";
import {
  REQUEST_TIMEOUT_MS,
  shortenUrl,
  warmUp,
  type ShortenError,
} from "../lib/api";
import { findInHistory, type HistoryItem } from "../lib/history";
import { normalizeUrl, validateUrl } from "../lib/url";
import { BlankTicket, ResultCard } from "./ResultCard";

// The wait is told in stages. Before the first one a request is just a
// request; the server sleeps on Render's free plan and can take ~1 minute.
export const COLD_START_NOTICE_MS = 3000;
export const WAKING_NOTICE_MS = 15_000;
export const ALMOST_NOTICE_MS = 40_000;

type FormError = { kind: "invalid_url" } | ShortenError;

// `id` remounts the card even when the same link shows again, so focus
// returns to Copy every time.
type Result = {
  id: number;
  shortUrl: string;
  originalUrl: string;
  reused: boolean;
};

/** Lets the page move focus to the URL field, e.g. after clearing history. */
export type ShortenFormHandle = { focusInput: () => void };

type ShortenFormProps = {
  /** Links already shortened in this browser; a match skips the API. */
  history?: HistoryItem[];
  /** Called with every link that should go first in the history. */
  onShortened?: (item: HistoryItem) => void;
  /** Called with the short link the ticket is showing. */
  onResult?: (shortUrl: string) => void;
  /** Title and lead, kept with the form on the person's side of the page. */
  intro?: ReactNode;
  ref?: Ref<ShortenFormHandle>;
};

function errorText(t: Messages, error: FormError, seconds: number): string {
  switch (error.kind) {
    case "invalid_url":
      return t.invalidUrl;
    case "invalid":
      return t.badRequest;
    case "rate_limited":
      return t.rateLimited(seconds);
    case "server":
      return t.serverError;
    case "network":
      return t.networkError;
    case "timeout":
      return t.timeoutError;
  }
}

// Red is for what the person typed. A busy or unreachable server is not
// their mistake, so it speaks in the page's neutral voice.
function ErrorIcon({ error }: { error: FormError }) {
  const className = "mt-0.5 size-4 shrink-0";
  switch (error.kind) {
    case "invalid_url":
    case "invalid":
      return <CircleAlert aria-hidden="true" className={className} />;
    case "rate_limited":
      return <Hourglass aria-hidden="true" className={className} />;
    case "server":
      return <ServerCrash aria-hidden="true" className={className} />;
    case "network":
      return <WifiOff aria-hidden="true" className={className} />;
    case "timeout":
      return <TimerOff aria-hidden="true" className={className} />;
  }
}

function waitText(t: Messages, elapsedMs: number): string {
  if (elapsedMs >= ALMOST_NOTICE_MS)
    return t.waitAlmost(REQUEST_TIMEOUT_MS / 1000);
  if (elapsedMs >= WAKING_NOTICE_MS) return t.waitWaking;
  return t.waitSlow;
}

export function ShortenForm({
  history = [],
  onShortened,
  onResult,
  intro,
  ref,
}: ShortenFormProps) {
  const { t } = useI18n();
  const messageId = useId();
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => ({
    focusInput: () => input.current?.focus(),
  }));
  const warmedUp = useRef(false);
  const resultCount = useRef(0);

  const [value, setValue] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<FormError | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (warmedUp.current) return;
    warmedUp.current = true;
    warmUp();
  }, []);

  // Counts the wait in whole seconds while a request is out.
  useEffect(() => {
    if (!submitting) return;
    const started = Date.now();
    const timer = setInterval(() => setElapsed(Date.now() - started), 1000);
    return () => {
      clearInterval(timer);
      setElapsed(0);
    };
  }, [submitting]);

  // 429 countdown: one tick per second, then the button comes back.
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => {
      setCooldown(cooldown - 1);
      if (cooldown === 1) {
        setError((current) =>
          current?.kind === "rate_limited" ? null : current,
        );
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setValue(event.target.value);
    if (error && error.kind !== "rate_limited") setError(null);
  }

  function showResult(item: HistoryItem, reused: boolean) {
    resultCount.current += 1;
    setResult({
      id: resultCount.current,
      shortUrl: item.shortUrl,
      originalUrl: item.originalUrl,
      reused,
    });
    onShortened?.(item);
    onResult?.(item.shortUrl);
    setValue("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting || cooldown > 0) return;

    const url = normalizeUrl(value);
    if (!url) return;
    if (!validateUrl(url)) {
      setError({ kind: "invalid_url" });
      input.current?.focus();
      return;
    }

    setError(null);

    // Same link as before: show the saved one, which saves a request and
    // avoids a second code for the same URL. It also moves back to the top.
    const saved = findInHistory(history, url);
    if (saved) {
      showResult(saved, true);
      return;
    }

    setSubmitting(true);
    const outcome = await shortenUrl(url);
    setSubmitting(false);

    if (outcome.ok) {
      showResult(
        {
          shortUrl: outcome.shortUrl,
          originalUrl: url,
          createdAt: new Date().toISOString(),
        },
        false,
      );
      return;
    }

    setError(outcome.error);
    if (outcome.error.kind === "rate_limited") {
      setCooldown(outcome.error.retryAfter);
    }
    input.current?.focus();
  }

  const urlRejected =
    error?.kind === "invalid_url" || error?.kind === "invalid";
  const waiting = submitting && elapsed >= COLD_START_NOTICE_MS;
  const hasMessage = error !== null || waiting;

  return (
    <>
      {/* From xl this side stays in view while the stubs on the right
          scroll, so another link is one paste away. */}
      <div className="xl:sticky xl:top-10 xl:[grid-area:side]">
        {intro}
        {/* Phones stack the field, the message and the button in that order,
          so a message never lands below the button, away from the field. */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 grid gap-x-3 gap-y-2 sm:mt-10 sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <label htmlFor={`${messageId}-input`} className="sr-only">
            {t.inputLabel}
          </label>
          <input
            ref={input}
            id={`${messageId}-input`}
            type="text"
            inputMode="url"
            enterKeyHint="go"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            autoFocus
            value={value}
            onChange={handleChange}
            placeholder={t.inputPlaceholder}
            aria-invalid={urlRejected}
            aria-describedby={hasMessage ? messageId : undefined}
            className="min-h-14 w-full min-w-0 rounded border border-edge bg-field px-4 text-lg transition-colors placeholder:text-muted hover:border-ink focus-visible:border-ink focus-visible:outline-offset-0 aria-invalid:border-danger sm:col-start-1 sm:row-start-1 sm:min-h-15 sm:px-5"
          />

          <p
            id={messageId}
            aria-live="polite"
            className={`flex min-h-[2lh] items-start gap-2 text-[0.9375rem] leading-snug sm:col-span-2 sm:row-start-2 sm:min-h-6 ${
              urlRejected ? "text-danger" : "text-muted"
            }`}
          >
            {error ? (
              <>
                <ErrorIcon error={error} />
                {error.kind === "rate_limited" ? (
                  <>
                    <span aria-hidden="true">
                      {errorText(t, error, cooldown)}
                    </span>
                    <span className="sr-only">
                      {errorText(t, error, error.retryAfter)}
                    </span>
                  </>
                ) : (
                  <span>{errorText(t, error, 0)}</span>
                )}
              </>
            ) : waiting ? (
              <>
                <LoaderCircle
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 motion-safe:animate-spin"
                />
                {/* The stage text changes three times and is announced; the
                  seconds tick every second and are only shown. */}
                <span>
                  {waitText(t, elapsed)}{" "}
                  <span aria-hidden="true" className="text-ink tabular-nums">
                    {t.elapsed(Math.floor(elapsed / 1000))}
                  </span>
                </span>
              </>
            ) : null}
          </p>

          {/* Busy is not disabled: while a request is out the button keeps its
            full colour and says what it is doing. */}
          <button
            type="submit"
            disabled={!value.trim() || cooldown > 0}
            aria-disabled={submitting || undefined}
            aria-busy={submitting || undefined}
            className="inline-flex min-h-14 shrink-0 items-center justify-center gap-2 rounded border-2 border-button bg-button px-8 text-lg font-semibold text-button-ink transition-colors hover:bg-button/85 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-button sm:col-start-2 sm:row-start-1 sm:min-h-15"
          >
            {submitting && (
              <LoaderCircle
                aria-hidden="true"
                className="size-5 motion-safe:animate-spin"
              />
            )}
            {submitting ? t.submitting : t.submit}
          </button>
        </form>
      </div>

      <div aria-live="polite" className="mt-6 xl:mt-0 xl:[grid-area:ticket]">
        {result ? (
          <ResultCard
            key={result.id}
            shortUrl={result.shortUrl}
            originalUrl={result.originalUrl}
            reused={result.reused}
          />
        ) : (
          <BlankTicket printing={submitting} />
        )}
      </div>
    </>
  );
}
