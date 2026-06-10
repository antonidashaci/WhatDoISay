import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";
import { planFeatures, planPricing } from "@/lib/plan";
import { getProStrings } from "@/lib/ui-strings";
import type { Locale } from "@/lib/schema";

export default function ProPage() {
  const [locale, setLocale] = useState<Locale>("tr");
  const p = getProStrings(locale);
  const pricing = planPricing(locale);
  const features = planFeatures(locale);

  useEffect(() => {
    const saved = window.localStorage.getItem("wdis-locale");
    if (saved === "tr" || saved === "en") setLocale(saved as Locale);
    else if (navigator.language.toLowerCase().startsWith("tr")) setLocale("tr");
    else setLocale("en");
  }, []);

  const brand = locale === "tr" ? "NeDiyim" : "WhatDoISay";

  return (
    <>
      <Head>
        <title>{brand} Pro — {p.pageTitle}</title>
        <meta name="description" content={p.pageSub} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="landing pro-page">
        <div className="blobs" aria-hidden>
          <div className="blob blob-1" />
          <div className="blob blob-2" />
        </div>

        <header className="landing-header">
          <Link href="/" className="brand" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="brand-icon">✨</div>
            {brand}
          </Link>
          <Link href="/app" className="nav-btn primary">{p.backToApp}</Link>
        </header>

        <main className="landing-main pro-main">
          <h1 className="pro-page-title">{p.pageTitle}</h1>
          <p className="pro-page-sub">{p.pageSub}</p>

          <div className="pro-pricing-grid">
            <div className="pro-price-card">
              <div className="pro-price-label">{p.weekly}</div>
              <div className="pro-price-amount">{pricing.weekly}</div>
              <div className="pro-price-period">{p.perWeek}</div>
            </div>
            <div className="pro-price-card pro-price-featured">
              <div className="pro-price-label">{p.monthly}</div>
              <div className="pro-price-amount">{pricing.monthly}</div>
              <div className="pro-price-period">{p.perMonth}</div>
            </div>
            {pricing.yearly && (
              <div className="pro-price-card">
                <div className="pro-price-label">{p.yearly}</div>
                <div className="pro-price-amount">{pricing.yearly}</div>
                <div className="pro-price-period">{p.perYear}</div>
              </div>
            )}
          </div>
          <p className="pro-coming-soon">{p.comingSoon}</p>

          <div className="pro-compare-table">
            <div className="pro-compare-head">
              <span className="pro-compare-feature-col" />
              <span>{p.freeLabel}</span>
              <span className="pro-compare-pro-col">✨ {p.proLabel}</span>
            </div>
            {features.map((f) => (
              <div className="pro-compare-row" key={f.id}>
                <span className="pro-compare-feature">{f.label}</span>
                <span className="pro-compare-free">
                  {typeof f.free === "boolean" ? (f.free ? "✓" : "—") : f.free}
                </span>
                <span className="pro-compare-pro">
                  {typeof f.pro === "boolean" ? (f.pro ? "✓" : "—") : f.pro}
                </span>
              </div>
            ))}
          </div>

          <h2 className="pro-why-title">{p.whyProTitle}</h2>
          <ul className="pro-why-list">
            {p.whyProItems.map((item) => (
              <li key={item}><span className="compare-check">✓</span> {item}</li>
            ))}
          </ul>

          <Link href="/app" className="hero-cta">{p.backToApp}</Link>
        </main>
      </div>
    </>
  );
}
