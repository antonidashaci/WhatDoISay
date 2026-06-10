import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getLanding } from "@/lib/ui-strings";
import type { Locale } from "@/lib/schema";

const SPARKLES = "✨";

export default function Landing() {
  const [locale, setLocale] = useState<Locale>("tr");
  const l = getLanding(locale);

  useEffect(() => {
    const saved = window.localStorage.getItem("wdis-locale");
    if (saved === "tr" || saved === "en") {
      setLocale(saved as Locale);
    } else if (navigator.language.toLowerCase().startsWith("tr")) {
      setLocale("tr");
    } else {
      setLocale("en");
    }
  }, []);

  const switchLocale = () => {
    const next: Locale = locale === "tr" ? "en" : "tr";
    setLocale(next);
    window.localStorage.setItem("wdis-locale", next);
  };

  const brandName = locale === "tr" ? "NeDiyim" : "WhatDoISay";

  const features = [
    { icon: "⚡", title: l.everyPlatform, desc: l.everyPlatformD },
    { icon: "💬", title: l.threeVibes, desc: l.threeVibesD },
    { icon: "🔒", title: l.privacyTitle, desc: l.privacyD },
  ];

  const compareRows = [
    { chatbot: l.compareRow1Chatbot, us: l.compareRow1Us },
    { chatbot: l.compareRow2Chatbot, us: l.compareRow2Us },
    { chatbot: l.compareRow3Chatbot, us: l.compareRow3Us },
  ];

  return (
    <>
      <Head>
        <title>{brandName} — {l.heroTitle} {l.heroAccent} {l.heroEnd}</title>
        <meta name="description" content={l.heroSub} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="landing">
        <div className="blobs" aria-hidden>
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>

        {/* Header */}
        <header className="landing-header">
          <div className="brand">
            <div className="brand-icon">{SPARKLES}</div>
            {brandName}
          </div>
          <div className="landing-nav">
            <button className="nav-btn" onClick={switchLocale} aria-label="Toggle language">
              {locale === "tr" ? "🇹🇷 TR" : "🇬🇧 EN"}
            </button>
            <Link href="/app" className="nav-btn primary">
              {locale === "tr" ? "Başla" : "Start"}
            </Link>
          </div>
        </header>

        {/* Main */}
        <main className="landing-main">
          <div className="hero">
            <div className="hero-badge">
              <span className="badge-spark">{SPARKLES}</span>
              {l.aiBadge}
            </div>

            <h1 className="hero-title">
              &ldquo;{l.heroTitle} <span className="hero-accent">{l.heroAccent}</span> {l.heroEnd}&rdquo;
            </h1>

            <p className="hero-sub">{l.heroSub}</p>

            <div>
              <Link href="/app" className="hero-cta">{l.ctaStart}</Link>
            </div>
            <p className="hero-note">{l.freeDaily}</p>
          </div>

          {/* Feature cards */}
          <div className="features">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Why not ChatGPT comparison */}
          <section className="compare">
            <h2 className="compare-title">{l.compareTitle}</h2>
            <p className="compare-sub">{l.compareSub}</p>
            <div className="compare-grid">
              <div className="compare-head compare-head-chatbot">{l.compareChatbotLabel}</div>
              <div className="compare-head compare-head-us">{SPARKLES} {l.compareUsLabel}</div>
              {compareRows.map((row, i) => (
                <div className="compare-row" key={i}>
                  <div className="compare-cell compare-cell-chatbot">
                    <span className="compare-x">✕</span> {row.chatbot}
                  </div>
                  <div className="compare-cell compare-cell-us">
                    <span className="compare-check">✓</span> {row.us}
                  </div>
                </div>
              ))}
            </div>
            <Link href="/app" className="hero-cta compare-cta">{l.ctaStart}</Link>
          </section>
        </main>

        {/* Footer */}
        <footer className="landing-footer">
          <div className="footer-inner">
            <div>© {new Date().getFullYear()} {brandName} — {l.footerRights}</div>
            <div className="footer-links">
              <Link href="/app">{locale === "tr" ? "Uygulama" : "App"}</Link>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
