import { Check, Copy } from "lucide-react";
import { useI18n } from "../i18n/useI18n";

/**
 * Icon and label for a Copy button. Both labels share one grid cell and the
 * idle one only hides, so the button keeps its width when "Copy" turns into
 * "Copied!" and the buttons next to it stay put.
 */
export function CopyLabel({ copied }: { copied: boolean }) {
  const { t } = useI18n();
  const Icon = copied ? Check : Copy;

  return (
    <>
      <Icon aria-hidden="true" className="size-4 shrink-0" />
      <span className="grid">
        <span
          aria-hidden={copied}
          className={`col-start-1 row-start-1 ${copied ? "invisible" : ""}`}
        >
          {t.copy}
        </span>
        <span
          aria-hidden={!copied}
          className={`col-start-1 row-start-1 ${copied ? "" : "invisible"}`}
        >
          {t.copied}
        </span>
      </span>
    </>
  );
}
