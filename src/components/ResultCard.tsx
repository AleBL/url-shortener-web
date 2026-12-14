import { ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";
import { selectText, useClipboard } from "../hooks/useClipboard";
import { useI18n } from "../i18n/useI18n";
import { displayUrl, splitShortUrl } from "../lib/url";
import { CopyLabel } from "./CopyLabel";

type ResultCardProps = {
  shortUrl: string;
  originalUrl: string;
  /** The link came from this browser's history instead of the API. */
  reused?: boolean;
};

const label =
  "block text-xs font-bold tracking-[0.1em] text-stock-muted uppercase";

/**
 * The issued ticket: the code is the number on the ticket, the destination
 * sits on the stub past the perforation.
 */
export function ResultCard({ shortUrl, originalUrl, reused }: ResultCardProps) {
  const { t } = useI18n();
  const { copied, copy } = useClipboard();
  const copyButton = useRef<HTMLButtonElement>(null);
  const linkText = useRef<HTMLParagraphElement>(null);
  const { host, code } = splitShortUrl(shortUrl);

  // "Paste, Enter, Enter": the second Enter copies the new link.
  useEffect(() => {
    copyButton.current?.focus();
  }, [shortUrl]);

  async function handleCopy() {
    const ok = await copy(shortUrl);
    if (!ok && linkText.current) selectText(linkText.current);
  }

  // The stub moves beside the body only when the ticket itself is wide
  // (56rem), not the screen: from xl the ticket sits in the right column.
  return (
    <div className="@container/ticket">
      <div className="grid rounded-md bg-stock text-stock-ink motion-safe:animate-ticket-issue @4xl/ticket:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="@container min-w-0 p-5 sm:p-8">
          <div>
            <span className={label}>{t.shortLabel}</span>
            {reused && (
              <p className="mt-1 text-sm text-stock-muted">{t.reused}</p>
            )}
          </div>

          {/* One element holds the whole link, so the clipboard fallback can
            select it for Ctrl+C. Both parts stay inline-level: a block
            between them would put a line break inside the copied URL.
            The code sizes to the ticket, not the screen: six of the widest
            letters ("WWWWWW") take 6em, so 16.5cqi never wraps a code. */}
          <p ref={linkText} className="mt-2 min-w-0">
            <span className="inline-block w-full text-[0.9375rem] [overflow-wrap:anywhere] text-stock-muted">
              {host}
            </span>
            <span className="mt-3 inline-block font-slab text-[length:min(6.5rem,16.5cqi)] leading-[0.86] font-bold tracking-[0.01em] whitespace-nowrap text-serial code-figures">
              {code}
            </span>
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              ref={copyButton}
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-11 items-center gap-2 rounded bg-stock-action px-5 font-semibold text-stock-action-ink transition-colors hover:bg-stock-action/85 focus-visible:outline-stock-ink"
            >
              <CopyLabel copied={copied} />
            </button>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded border-[1.5px] border-stock-ink px-5 font-semibold transition-colors hover:bg-stock-ink/10 focus-visible:outline-stock-ink"
            >
              <ExternalLink aria-hidden="true" className="size-4" />
              {t.open} <span className="sr-only">{t.newTabHint}</span>
            </a>
          </div>
        </div>

        <div className="perforation min-w-0 p-5 sm:p-8 @4xl/ticket:perforation-y">
          {/* Like a real claim check, the stub repeats the ticket's number.
            Screen readers already heard it above. */}
          <div className="flex items-baseline justify-between gap-4">
            <span className={label}>{t.destinationLabel}</span>
            <span
              aria-hidden="true"
              className="font-slab text-lg leading-none font-bold code-figures"
            >
              {code}
            </span>
          </div>
          <p
            title={originalUrl}
            className="mt-2 line-clamp-4 text-[1.0625rem] leading-snug [overflow-wrap:anywhere]"
          >
            {displayUrl(originalUrl)}
          </p>
        </div>
      </div>
    </div>
  );
}

const blanks = [0, 1, 2, 3, 4, 5];

/**
 * The ticket waiting on the counter before the first link: the same paper
 * and fields, with six blanks where the code will print. Decorative, so
 * hidden from screen readers; the subtitle already says what to do.
 */
export function BlankTicket({ printing }: { printing?: boolean }) {
  const { t } = useI18n();

  return (
    <div aria-hidden="true" className="@container/ticket">
      <div className="grid rounded-md bg-stock text-stock-ink @4xl/ticket:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="@container min-w-0 p-5 sm:p-8">
          <span className={label}>{t.shortLabel}</span>
          <p className="mt-2 text-[0.9375rem] text-stock-muted">
            {t.blankTicket}
          </p>
          {/* One box per character, like the fields of a paper form, at the
              printed code's size and line, so the ticket keeps its height
              when the code replaces them. */}
          <p className="mt-3 flex h-[0.86em] items-end gap-[0.1em] font-slab text-[length:min(6.5rem,16.5cqi)]">
            {blanks.map((i) => (
              <span
                key={i}
                style={{ animationDelay: `${i * 120}ms` }}
                className={`h-[0.8em] w-[0.56em] rounded-[0.05em] border-2 border-stock-ink/25 ${
                  printing ? "motion-safe:animate-blank-print" : ""
                }`}
              />
            ))}
          </p>
          <div className="mt-6 min-h-11" />
        </div>
        <div className="perforation min-w-0 p-5 sm:p-8 @4xl/ticket:perforation-y">
          <span className={label}>{t.destinationLabel}</span>
          <p className="mt-2 text-[1.0625rem] leading-snug text-stock-muted">
            {t.blankDestination}
          </p>
        </div>
      </div>
    </div>
  );
}
