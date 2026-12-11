import { useId, useRef, useState } from "react";
import { selectText, useClipboard } from "../hooks/useClipboard";
import { useI18n } from "../i18n/useI18n";
import type { HistoryItem } from "../lib/history";
import { displayUrl, splitShortUrl } from "../lib/url";
import { CopyLabel } from "./CopyLabel";

type HistoryListProps = {
  items: HistoryItem[];
  onClear: () => void;
  /** Short link already on the ticket above; listing it again is noise. */
  hide?: string;
};

type HistoryRowProps = {
  item: HistoryItem;
  onCopied: (shortUrl: string) => void;
  /** Says the links open in a new tab, once for the whole list. */
  hintId: string;
};

/** A stub: the code on the left, the destination past the perforation. */
function HistoryRow({ item, onCopied, hintId }: HistoryRowProps) {
  const { copied, copy } = useClipboard();
  const link = useRef<HTMLAnchorElement>(null);
  const { host, code } = splitShortUrl(item.shortUrl);
  const destination = displayUrl(item.originalUrl);

  async function handleCopy() {
    const ok = await copy(item.shortUrl);
    if (ok) onCopied(`${host}${code}`);
    else if (link.current) selectText(link.current);
  }

  return (
    <li className="grid rounded bg-stock text-stock-ink @2xl/history:grid-cols-[minmax(0,1fr)_20rem]">
      {/* Rows follow the list's width, not the screen's: from xl the list
          sits in the right column. Below 56rem the host gets a line of its
          own, so it always shows whole, and Copy sits on the code's line.
          From 56rem one line has room. */}
      <div className="relative min-w-0 py-2 pr-3 pl-4 sm:pl-6 @4xl/history:flex @4xl/history:items-center @4xl/history:gap-3 @4xl/history:py-2.5">
        {/* Inline text only, so the clipboard fallback selects exactly the
            URL: flex or block children would add line breaks to the copy. */}
        <a
          ref={link}
          href={item.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={hintId}
          className="block min-w-0 rounded-sm py-1 decoration-2 underline-offset-4 hover:underline focus-visible:outline-stock-ink @4xl/history:flex-1 @4xl/history:py-2 @4xl/history:whitespace-nowrap"
        >
          <span className="inline-block w-full truncate text-[0.8125rem] text-stock-muted @4xl/history:mr-2.5 @4xl/history:w-auto @4xl/history:max-w-[calc(100%-8rem)] @4xl/history:align-[-0.15em]">
            {host}
          </span>
          {/* A 44 px line, the height of Copy, which sits beside it. */}
          <span className="font-slab text-[1.875rem] leading-11 font-bold code-figures @4xl/history:leading-none">
            {code}
          </span>
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="absolute right-3 bottom-3 inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded border border-stock-ink px-3.5 text-sm font-semibold transition-colors hover:bg-stock-ink/10 focus-visible:outline-stock-ink @4xl/history:static @4xl/history:ml-auto"
        >
          <CopyLabel copied={copied} />
          {/* Tells the Copy buttons apart for screen readers. */}{" "}
          <span className="sr-only">{code}</span>
        </button>
      </div>
      <div className="perforation flex min-w-0 items-center px-4 py-3 notch-sm sm:px-6 @2xl/history:perforation-y">
        <p title={item.originalUrl} className="truncate text-sm">
          {destination}
        </p>
      </div>
    </li>
  );
}

export function HistoryList({ items, onClear, hide }: HistoryListProps) {
  const { t } = useI18n();
  const headingId = useId();
  const hintId = useId();
  // A focused button changing its own label is not reliably announced, so
  // copies from the list speak through this region instead.
  const [announcement, setAnnouncement] = useState("");

  const visible = items.filter((item) => item.shortUrl !== hide);
  if (visible.length === 0) return null;

  return (
    <section
      aria-labelledby={headingId}
      className="mt-12 xl:[grid-area:history]"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="font-semibold">
          {t.historyTitle}
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="min-h-11 rounded-sm text-[0.9375rem] font-medium underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {t.historyClear}
        </button>
      </div>
      <ul className="@container/history mt-2 grid gap-2">
        {visible.map((item) => (
          <HistoryRow
            key={item.shortUrl}
            item={item}
            hintId={hintId}
            onCopied={(link) => setAnnouncement(t.copiedAnnouncement(link))}
          />
        ))}
      </ul>
      <p id={hintId} hidden>
        {t.newTabHint}
      </p>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </section>
  );
}
