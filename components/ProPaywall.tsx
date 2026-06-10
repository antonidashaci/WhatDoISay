import Link from "next/link";
import type { Locale } from "@/lib/schema";
import { getProStrings, type ProBlockReason } from "@/lib/ui-strings";

interface Props {
  locale: Locale;
  reason: ProBlockReason;
  onClose: () => void;
}

export function ProPaywall({ locale, reason, onClose }: Props) {
  const p = getProStrings(locale);

  return (
    <div className="paywall-overlay" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="paywall-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="paywall-close" onClick={onClose} aria-label="Close">✕</button>
        <div className="paywall-badge">✨ Pro</div>
        <h2 className="paywall-title">
          {reason === "detailed" ? p.paywallTitleDetailed : p.paywallTitleDaily}
        </h2>
        <p className="paywall-sub">{p.paywallSub}</p>
        <ul className="paywall-list">
          {p.paywallBenefits.map((b) => (
            <li key={b}><span className="compare-check">✓</span> {b}</li>
          ))}
        </ul>
        <Link href="/pro" className="paywall-cta">{p.paywallCta}</Link>
        <p className="paywall-note">{p.paywallNote}</p>
      </div>
    </div>
  );
}
