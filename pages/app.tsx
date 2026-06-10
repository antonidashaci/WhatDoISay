import Head from "next/head";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { PickerChips } from "@/components/PickerChips";
import { ProPaywall } from "@/components/ProPaywall";
import { copyTextAndOpenApp, resolveCopyOpenPlatform } from "@/lib/platform-links";
import { checkQuota, consumeQuota, getQuota, type QuotaBlockReason } from "@/lib/quota";
import { replyLabelsForRelationship } from "@/lib/relationship-tones";
import { SHARE_IMAGE_KEY, SHARE_TEXT_KEY } from "@/lib/share-payload";
import { getStrings } from "@/lib/ui-strings";
import {
  LENGTHS,
  PLATFORMS,
  RELATIONSHIPS,
  type AnalysisMode,
  type AnalysisResult,
  type AnalyzeResponse,
  type LengthId,
  type Locale,
  type RelationshipId,
  type ReplyLang,
  type ReplyVariant,
  type RiskLevel,
} from "@/lib/schema";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const SPARKLES = "✨";
const PREFS_KEY = "wdis-prefs";
const FAVS_KEY = "wdis-favs";

interface Prefs {
  relationship: RelationshipId | null;
  length: LengthId;
  emoji: boolean;
  replyLang: ReplyLang;
  legalMode: boolean;
  analysisMode: AnalysisMode;
  autoAnalyze: boolean;
}

export default function AppPage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [relationship, setRelationship] = useState<RelationshipId | null>(null);
  const [length, setLength] = useState<LengthId>("medium");
  const [emoji, setEmoji] = useState(true);
  const [replyLang, setReplyLang] = useState<ReplyLang>("auto");
  const [note, setNote] = useState("");
  const [legalMode, setLegalMode] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<AnalysisMode>("quick");
  const [showReplies, setShowReplies] = useState(true);
  const [showPaste, setShowPaste] = useState(false);
  const [showTune, setShowTune] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [quotaLeft, setQuotaLeft] = useState<number | null>(null);
  const [isPro, setIsPro] = useState(false);
  const [paywallReason, setPaywallReason] = useState<QuotaBlockReason | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [shareBanner, setShareBanner] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [refining, setRefining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isMock, setIsMock] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<ReplyVariant[]>([]);
  const [favOpen, setFavOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const prefsLoaded = useRef(false);
  const autoTriggered = useRef(false);
  const t = getStrings(locale);

  const refreshQuota = useCallback(() => {
    const q = getQuota();
    setIsPro(q.isPro);
    setQuotaLeft(q.isPro ? null : q.remaining);
  }, []);

  // ── Load locale, prefs, favorites on mount ──
  useEffect(() => {
    const savedLocale = window.localStorage.getItem("wdis-locale");
    if (savedLocale === "tr" || savedLocale === "en") setLocale(savedLocale as Locale);
    else if (navigator.language.toLowerCase().startsWith("tr")) setLocale("tr");

    try {
      const p = window.localStorage.getItem(PREFS_KEY);
      if (p) {
        const prefs = JSON.parse(p) as Partial<Prefs>;
        if (prefs.relationship !== undefined) setRelationship(prefs.relationship);
        if (prefs.length) setLength(prefs.length);
        if (typeof prefs.emoji === "boolean") setEmoji(prefs.emoji);
        if (prefs.replyLang) setReplyLang(prefs.replyLang);
        if (typeof prefs.legalMode === "boolean") setLegalMode(prefs.legalMode);
        if (prefs.analysisMode === "detailed" || prefs.analysisMode === "quick") {
          setAnalysisMode(prefs.analysisMode);
        }
        if (typeof prefs.autoAnalyze === "boolean") setAutoAnalyze(prefs.autoAnalyze);
      }
      refreshQuota();
      const f = window.localStorage.getItem(FAVS_KEY);
      if (f) setFavorites(JSON.parse(f) as ReplyVariant[]);

      const params = new URLSearchParams(window.location.search);
      const resolveLoc = (): Locale => {
        if (savedLocale === "tr" || savedLocale === "en") return savedLocale;
        return navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
      };
      if (params.get("shareError") === "1") {
        setShareBanner(getStrings(resolveLoc()).shareError);
        window.history.replaceState({}, "", "/app");
      }

      try {
        const sharedImage = sessionStorage.getItem(SHARE_IMAGE_KEY);
        const sharedText = sessionStorage.getItem(SHARE_TEXT_KEY);
        if (sharedImage) {
          setImage(sharedImage);
          sessionStorage.removeItem(SHARE_IMAGE_KEY);
        }
        if (sharedText) {
          setText(sharedText);
          setShowPaste(true);
          sessionStorage.removeItem(SHARE_TEXT_KEY);
        }
        if (sharedImage || sharedText) {
          setShareBanner(getStrings(resolveLoc()).shareImported);
          window.history.replaceState({}, "", "/app");
        }
      } catch { /* sessionStorage unavailable */ }
    } catch { /* ignore corrupt storage */ }
    prefsLoaded.current = true;
  }, [refreshQuota]);

  // ── Persist prefs ──
  useEffect(() => {
    if (!prefsLoaded.current) return;
    const prefs: Prefs = { relationship, length, emoji, replyLang, legalMode, analysisMode, autoAnalyze };
    window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }, [relationship, length, emoji, replyLang, legalMode, analysisMode, autoAnalyze]);

  // ── Persist favorites ──
  useEffect(() => {
    if (!prefsLoaded.current) return;
    window.localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const switchLocale = (next: Locale) => {
    setLocale(next);
    window.localStorage.setItem("wdis-locale", next);
  };

  const onPickImage = (file: File | undefined) => {
    if (!file) return;
    setError(null);
    if (file.size > MAX_IMAGE_BYTES) {
      setError(locale === "tr" ? "Görsel 5 MB'den büyük." : "Image is larger than 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onPaste = useCallback((e: React.ClipboardEvent) => {
    const item = Array.from(e.clipboardData.items).find((i) => i.type.startsWith("image/"));
    if (item) {
      const file = item.getAsFile();
      if (file) onPickImage(file);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const canSubmit = !loading && (text.trim().length > 0 || image !== null);

  // Auto-analyze when screenshot is ready (10-second flow)
  useEffect(() => {
    if (!prefsLoaded.current || !autoAnalyze || loading || result) return;
    if (!(image || text.trim()) || autoTriggered.current) return;
    autoTriggered.current = true;
    const timer = window.setTimeout(() => { runAnalyze(); }, 450);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [image, text, autoAnalyze]);

  useEffect(() => {
    if (!image && !text.trim()) autoTriggered.current = false;
  }, [image, text]);

  const runAnalyze = async (refine?: string) => {
    setError(null);
    if (!refine) {
      const block = checkQuota(analysisMode);
      if (block) {
        setPaywallReason(block);
        return;
      }
    } else {
      const block = checkQuota("quick");
      if (block) {
        setPaywallReason(block);
        return;
      }
    }
    if (refine) setRefining(true);
    else { setResult(null); setLoading(true); }
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          text: text.trim() || undefined,
          image: image || undefined,
          relationship: relationship || undefined,
          length,
          emoji,
          replyLang,
          note: note.trim() || undefined,
          refine: refine || undefined,
          legalMode,
          analysisMode,
          previousReplies: refine ? result?.replies : undefined,
        }),
      });
      const data = (await res.json()) as AnalyzeResponse;
      if (!data.ok || !data.result) {
        setError(data.error || t.errorGeneric);
        return;
      }
      setResult(data.result);
      setIsMock(Boolean(data.mock));
      setShowReplies(analysisMode === "quick" || !data.result.detailed_explanation);
      consumeQuota(refine ? "quick" : analysisMode);
      refreshQuota();
      // prefill chips from detected context (don't override explicit user choice)
      const det = data.result.detected;
      if (det?.relationship && RELATIONSHIPS.some((r) => r.id === det.relationship) && !relationship) {
        setRelationship(det.relationship as RelationshipId);
      }
      if (det?.is_official && !legalMode) {
        setLegalMode(true);
      }
      if (!refine) {
        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    } catch {
      setError(t.errorGeneric);
    } finally {
      setLoading(false);
      setRefining(false);
    }
  };

  // ── Keyboard shortcuts ──
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inText = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA");
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        if (!loading && !result && canSubmit) runAnalyze();
        return;
      }
      if (!inText && result && ["1", "2", "3"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (result.replies[idx]) { e.preventDefault(); copyReply(idx); }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, result, text, image]);

  const copyReply = async (idx: number) => {
    if (!result?.replies[idx]) return;
    await navigator.clipboard.writeText(result.replies[idx].text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const copyOpenLabel = (platform: string | undefined) => {
    const p = resolveCopyOpenPlatform(platform);
    if (p === "instagram") return t.copyOpenInstagram;
    if (p === "sms") return t.copyOpenSms;
    if (p === "email") return t.copyOpenEmail;
    if (p === "whatsapp") return t.copyOpenWhatsapp;
    return t.copyOpenApp;
  };

  const copyAndOpen = async (idx: number) => {
    if (!result?.replies[idx]) return;
    try {
      await copyTextAndOpenApp(result.replies[idx].text, result.detected?.platform);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 2000);
    } catch {
      await copyReply(idx);
    }
  };

  const shareReply = async (textToShare: string) => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try { await navigator.share({ text: textToShare }); return; } catch { /* fall through */ }
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(textToShare)}`, "_blank", "noopener");
  };

  const isFav = (txt: string) => favorites.some((f) => f.text === txt);
  const toggleFav = (reply: ReplyVariant) => {
    setFavorites((prev) =>
      prev.some((f) => f.text === reply.text)
        ? prev.filter((f) => f.text !== reply.text)
        : [{ label: reply.label, text: reply.text }, ...prev]
    );
  };

  const reset = () => {
    setResult(null);
    setText("");
    setImage(null);
    setNote("");
    setError(null);
    setShowReplies(true);
    autoTriggered.current = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) onPickImage(file);
  };

  const relOptions = [
    { id: "auto", emoji: "✨", label: t.relationshipAuto },
    ...RELATIONSHIPS.map((r) => ({ id: r.id, emoji: r.emoji, label: locale === "tr" ? r.tr : r.en })),
  ];
  const tonePreview = replyLabelsForRelationship(relationship ?? undefined, locale, legalMode);
  const showLegalBanner = legalMode || Boolean(result?.detected?.is_official);
  const lengthOptions = LENGTHS.map((x) => ({ id: x.id, emoji: x.emoji, label: locale === "tr" ? x.tr : x.en }));
  const emojiOptions = [
    { id: "on", emoji: "😊", label: t.emojiOn },
    { id: "off", emoji: "🚫", label: t.emojiOff },
  ];
  const replyLangOptions = [
    { id: "auto", emoji: "🌐", label: t.replyLangAuto },
    { id: "tr", emoji: "🇹🇷", label: "Türkçe" },
    { id: "en", emoji: "🇬🇧", label: "English" },
  ];
  const analysisModeOptions = [
    { id: "quick", emoji: "💬", label: t.analysisModeQuick },
    { id: "detailed", emoji: "🔍", label: t.analysisModeDetailed },
  ];
  const hasDetailedContent = Boolean(
    result?.detailed_explanation?.trim() || (result?.key_points && result.key_points.length > 0)
  );

  const refineActions: Array<{ key: string; label: string; instr: string }> = [
    { key: "shorter", label: t.refineShorter, instr: locale === "tr" ? "daha kısa yap" : "make them shorter" },
    { key: "longer", label: t.refineLonger, instr: locale === "tr" ? "daha uzun ve detaylı yap" : "make them longer and more detailed" },
    { key: "firmer", label: t.refineFirmer, instr: locale === "tr" ? "daha sert ve kararlı yap" : "make them firmer and more assertive" },
    { key: "softer", label: t.refineSofter, instr: locale === "tr" ? "daha kibar ve yumuşak yap" : "make them softer and more polite" },
    { key: "apology", label: t.refineApology, instr: locale === "tr" ? "bir özür ekle" : "add an apology" },
  ];

  const riskLabel = (level: RiskLevel) =>
    level === "high" ? t.riskHigh : level === "medium" ? t.riskMedium : t.riskLow;
  const riskIcon = (level: RiskLevel) => (level === "high" ? "⚠️" : level === "medium" ? "⚡" : "✓");

  const labelFor = (
    list: readonly { id: string; tr: string; en: string }[],
    id: string | undefined
  ) => {
    const item = list.find((x) => x.id === id);
    return item ? (locale === "tr" ? item.tr : item.en) : id;
  };

  const brandName = locale === "tr" ? "NeDiyim" : "WhatDoISay";

  return (
    <>
      <Head>
        <title>{brandName} — {t.tagline}</title>
        <meta name="description" content={t.tagline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="page-wrapper">
        <div className="blobs" aria-hidden>
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>

        <div className="container">
          <div className="topbar">
            <Link href="/" className="brand" style={{ textDecoration: "none", color: "inherit" }}>
              <div className="brand-icon">{SPARKLES}</div>
              {brandName}
            </Link>
            <div className="topbar-actions">
              {!isPro && quotaLeft !== null && (
                <Link href="/pro" className="quota-badge">
                  {t.quotaRemaining.replace("{n}", String(quotaLeft))}
                </Link>
              )}
              {isPro ? (
                <Link href="/pro" className="quota-badge pro">{t.quotaProBadge}</Link>
              ) : (
                <Link href="/pro" className="pro-pill">Pro</Link>
              )}
              <div className="locale-toggle">
                <button className={locale === "en" ? "active" : ""} onClick={() => switchLocale("en")}>🇬🇧 EN</button>
                <button className={locale === "tr" ? "active" : ""} onClick={() => switchLocale("tr")}>🇹🇷 TR</button>
              </div>
            </div>
          </div>

          <p className="tagline">{t.tagline}</p>

          <div className="privacy-banner">{t.privacyBanner}</div>

          {shareBanner && (
            <div className="share-import-banner" role="status">
              {shareBanner}
              <button
                type="button"
                style={{ marginLeft: 8, background: "transparent", border: "none", cursor: "pointer", color: "inherit" }}
                onClick={() => setShareBanner(null)}
                aria-label="Dismiss"
              >
                ✕
              </button>
            </div>
          )}

          {!result && (
            <>
              <div
                className={`upload-hero ${image ? "has-image" : ""} ${dragOver ? "drag-over" : ""}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => { if (!image) fileRef.current?.click(); }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" && !image) fileRef.current?.click(); }}
              >
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  style={{ display: "none" }}
                  onChange={(e) => onPickImage(e.target.files?.[0])}
                />
                {image ? (
                  <div className="img-preview" style={{ margin: "0 auto" }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image} alt="screenshot" />
                    <button
                      type="button"
                      className="img-remove"
                      onClick={(e) => { e.stopPropagation(); setImage(null); if (fileRef.current) fileRef.current.value = ""; }}
                    >
                      {t.removeImage}
                    </button>
                    <button
                      type="button"
                      className="upload-btn"
                      style={{ marginTop: 10 }}
                      onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
                    >
                      📎 {t.uploadShot}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="upload-hero-title">📸 {t.uploadHeroTitle}</div>
                    <p className="upload-hero-sub">{t.uploadHeroSub}</p>
                    <button type="button" className="upload-hero-btn" onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}>
                      {t.uploadHeroBtn}
                    </button>
                    <p className="upload-drop-hint">{t.uploadDropHint}</p>
                    <p className="share-hint">{t.shareHint}</p>
                  </>
                )}
              </div>

              <button type="button" className="paste-toggle" onClick={() => setShowPaste((v) => !v)}>
                {showPaste ? t.pasteToggleHide : t.pasteToggleShow}
              </button>

              {showPaste && (
                <div className="paste-section card" style={{ marginTop: 8 }}>
                  <label className="field-label" htmlFor="msg">{t.pasteLabel}</label>
                  <textarea
                    id="msg"
                    className="msg-input"
                    value={text}
                    placeholder={t.pastePh}
                    rows={4}
                    maxLength={8000}
                    onChange={(e) => setText(e.target.value)}
                    onPaste={onPaste}
                  />
                </div>
              )}

              {autoAnalyze && (image || text.trim()) && !loading && !result && (
                <p className="auto-flow-hint">{t.autoFlowHint}</p>
              )}

              <button type="button" className="tune-toggle" onClick={() => setShowTune((v) => !v)}>
                {showTune ? t.tuneToggleHide : t.tuneToggleShow}
              </button>

              {showTune && (
              <div className="picker-card tune-panel">
                <PickerChips
                  label={t.analysisModeQ}
                  options={analysisModeOptions}
                  value={analysisMode}
                  onChange={(id) => setAnalysisMode(id as AnalysisMode)}
                />
                {analysisMode === "detailed" && (
                  <p className="legal-mode-hint" style={{ marginTop: 4, marginBottom: 8 }}>{t.analysisModeDetailedHint}</p>
                )}

                <PickerChips
                  label={t.relationshipQ}
                  options={relOptions}
                  value={relationship ?? "auto"}
                  onChange={(id) => setRelationship(id === "auto" ? null : (id as RelationshipId))}
                />
                <div className="tone-preview">
                  <span className="tone-preview-label">{t.tonePreviewLabel}</span>
                  {!relationship && !legalMode && (
                    <span style={{ display: "block", marginBottom: 6, fontSize: 11 }}>{t.tonePreviewAuto}</span>
                  )}
                  <div className="tone-preview-chips">
                    {tonePreview.map((label) => (
                      <span key={label} className="tone-preview-chip">{label}</span>
                    ))}
                  </div>
                </div>

                <button type="button" className="advanced-toggle" onClick={() => setShowAdvanced((v) => !v)}>
                  {showAdvanced ? t.advancedToggleHide : t.advancedToggle}
                  <span>{showAdvanced ? "▲" : "▼"}</span>
                </button>

                {showAdvanced && (
                  <>
                    <label className={`legal-mode-toggle ${legalMode ? "active" : ""}`}>
                      <input
                        type="checkbox"
                        checked={legalMode}
                        onChange={(e) => setLegalMode(e.target.checked)}
                      />
                      <span className="legal-mode-copy">
                        <span className="legal-mode-label">⚖️ {t.legalModeLabel}</span>
                        <span className="legal-mode-hint">{t.legalModeHint}</span>
                      </span>
                    </label>
                    <PickerChips label={t.lengthQ} options={lengthOptions} value={length} onChange={(id) => setLength(id as LengthId)} />
                    <PickerChips label={t.emojiQ} options={emojiOptions} value={emoji ? "on" : "off"} onChange={(id) => setEmoji(id === "on")} />
                    <PickerChips label={t.replyLangQ} options={replyLangOptions} value={replyLang} onChange={(id) => setReplyLang(id as ReplyLang)} />
                    <div>
                      <label className="field-label" htmlFor="note">
                        {t.noteQ} <span style={{ fontWeight: 400, fontSize: 12, color: "var(--muted-fg)" }}>{t.noteOpt}</span>
                      </label>
                      <input
                        id="note"
                        className="field-input"
                        value={note}
                        placeholder={t.notePh}
                        maxLength={500}
                        onChange={(e) => setNote(e.target.value)}
                      />
                    </div>
                    <label className="auto-analyze-toggle">
                      <input
                        type="checkbox"
                        checked={autoAnalyze}
                        onChange={(e) => setAutoAnalyze(e.target.checked)}
                      />
                      <span>{t.autoFlowHint}</span>
                    </label>
                  </>
                )}
              </div>
              )}

              {!autoAnalyze && (
              <div className="btn-row">
                <button className="generate-btn" disabled={!canSubmit || loading} onClick={() => runAnalyze()}>
                  {loading ? (
                    <><span className="spinner" /> {analysisMode === "detailed" ? t.generatingDetailed : t.generating}</>
                  ) : (
                    <>{analysisMode === "detailed" ? "🔍" : SPARKLES} {analysisMode === "detailed" ? t.generateBtnDetailed : t.generateBtn}</>
                  )}
                </button>
              </div>
              )}
              {!autoAnalyze && <p className="shortcut-hint">{t.shortcutHint}</p>}

              {/* Favorites panel (collapsible) */}
              {favorites.length > 0 && (
                <div className="fav-panel">
                  <div className="fav-header" onClick={() => setFavOpen((o) => !o)}>
                    <div className="fav-title">❤️ {t.favorites} <span className="fav-count">{favorites.length}</span></div>
                    <span style={{ color: "var(--muted-fg)" }}>{favOpen ? "▲" : "▼"}</span>
                  </div>
                  {favOpen && favorites.map((f, i) => (
                    <div key={i} className="fav-item">
                      <div className="fav-item-head">
                        <span className="reply-badge">{f.label}</span>
                        <div className="reply-actions">
                          <button className="icon-btn" onClick={() => navigator.clipboard.writeText(f.text)}>⎘ {t.copy}</button>
                          <button className="icon-btn" onClick={() => setFavorites((prev) => prev.filter((x) => x.text !== f.text))}>🗑 {t.remove}</button>
                        </div>
                      </div>
                      <div className="fav-item-text">{f.text}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {!result && autoAnalyze && canSubmit && !loading && (
            <div className="generate-sticky">
              <button className="generate-btn" onClick={() => runAnalyze()}>
                {SPARKLES} {analysisMode === "detailed" ? t.generateBtnDetailed : t.generateBtn}
              </button>
            </div>
          )}

          {paywallReason && (
            <ProPaywall
              locale={locale}
              reason={paywallReason}
              onClose={() => setPaywallReason(null)}
            />
          )}

          {error && <div className="error-box">{error}</div>}
          {result && isMock && <div className="mock-banner">{t.mockBanner}</div>}

          {loading && !result && (
            <div className="skeletons">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton">
                  <div className="skeleton-title" />
                  <div className="skeleton-line" />
                  <div className="skeleton-line w5" />
                  <div className="skeleton-line w4" />
                </div>
              ))}
            </div>
          )}

          {result && (
            <div className="results" ref={resultsRef}>
              {/* Risk banner */}
              <div className={`risk-card ${result.risk.level}`}>
                <span className="risk-icon">{riskIcon(result.risk.level)}</span>
                <span><span className="risk-title">{riskLabel(result.risk.level)}.</span> {result.risk.note}</span>
              </div>

              {hasDetailedContent && (
                <div className="card-result detailed-card">
                  <div className="result-label primary">{t.cardDetailedExplain}</div>
                  {result.detailed_explanation?.trim() && (
                    <p className="detailed-body">{result.detailed_explanation}</p>
                  )}
                  {result.key_points && result.key_points.length > 0 && (
                    <>
                      <div className="result-label muted" style={{ marginTop: 14 }}>{t.cardKeyPoints}</div>
                      <ul className="key-points-list">
                        {result.key_points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              )}

              <div className="card-result">
                <div className="result-label primary">{t.cardSummary}</div>
                <p className="result-body">{result.summary}</p>
                {result.detected && (result.detected.platform || result.detected.relationship) && (
                  <div className="detected-row">
                    <span>{t.detectedLabel}:</span>
                    {result.detected.platform && (
                      <span className="detected-chip">📱 {labelFor(PLATFORMS, result.detected.platform)}</span>
                    )}
                    {result.detected.relationship && (
                      <span className="detected-chip">👤 {labelFor(RELATIONSHIPS, result.detected.relationship)}</span>
                    )}
                    {result.detected.is_official && (
                      <span className="official-badge">⚖️ {t.officialDetected}</span>
                    )}
                  </div>
                )}
              </div>

              <div className="card-result">
                <div className="result-label muted">{t.cardSubtext}</div>
                <p className="result-body">{result.subtext}</p>
              </div>

              <div className="card-result">
                <div className="result-label warn">{t.cardIfIgnored}</div>
                <p className="result-body">{result.if_ignored}</p>
                <span className="deadline-pill">{t.cardDeadline}: {result.deadline ?? t.noDeadline}</span>
              </div>

              {hasDetailedContent && !showReplies && (
                <button type="button" className="show-replies-btn" onClick={() => setShowReplies(true)}>
                  {t.showRepliesBtn}
                </button>
              )}

              {(showReplies || !hasDetailedContent) && (
              <div className="card-result">
                <div className="reply-head" style={{ marginBottom: 4 }}>
                  <div className="result-label primary" style={{ marginBottom: 0 }}>{t.cardReplies}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    {hasDetailedContent && (
                      <button type="button" className="copy-btn" onClick={() => setShowReplies(false)}>
                        {t.hideRepliesBtn}
                      </button>
                    )}
                    <button className="copy-btn" disabled={loading} onClick={() => runAnalyze()}>
                      {loading ? <span className="spinner" style={{ width: 13, height: 13, borderColor: "rgba(150,150,150,0.4)", borderTopColor: "var(--primary)" }} /> : "↻"} {t.regenBtn}
                    </button>
                  </div>
                </div>

                {result.replies.map((r, i) => (
                  <div key={i} className="reply-option">
                    <div className="reply-head">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <span className="reply-num">{i + 1}</span>
                        <span className="reply-badge">{r.label}</span>
                      </div>
                      <div className="reply-actions">
                        <button
                          className={`icon-btn ${isFav(r.text) ? "fav-active" : ""}`}
                          onClick={() => toggleFav(r)}
                          title={t.saveFav}
                        >
                          {isFav(r.text) ? "❤️" : "🤍"}
                        </button>
                        <button className="icon-btn" onClick={() => shareReply(r.text)} title={t.share}>↗</button>
                        <button className={`copy-btn ${copiedIdx === i ? "copied" : ""}`} onClick={() => copyReply(i)}>
                          {copiedIdx === i ? `✓ ${t.copied}` : `⎘ ${t.copy}`}
                        </button>
                      </div>
                    </div>
                    <p className="reply-text">{r.text}</p>
                    <button
                      type="button"
                      className={`copy-btn copy-open-btn ${copiedIdx === i ? "copied" : ""}`}
                      style={{ marginTop: 10, width: "100%" }}
                      onClick={() => copyAndOpen(i)}
                    >
                      {copiedIdx === i ? `✓ ${t.copied}` : copyOpenLabel(result.detected?.platform)}
                    </button>
                  </div>
                ))}

                {/* Quick adjust bar */}
                <div className="refine-bar">
                  <span className="refine-label">{t.refineTitle}</span>
                  {refineActions.map((a) => (
                    <button
                      key={a.key}
                      className="refine-chip"
                      disabled={refining || loading}
                      onClick={() => runAnalyze(a.instr)}
                    >
                      {a.label}
                    </button>
                  ))}
                  {refining && <span style={{ fontSize: 12, color: "var(--muted-fg)" }}>{t.refining}</span>}
                </div>
              </div>
              )}

              {(showReplies || !hasDetailedContent) && (
              <>
              {/* Predicted counter-reply */}
              <div className="card-likely">
                <div className="result-label muted">{t.cardLikelyReply}</div>
                <p className="likely-body">&ldquo;{result.likely_reply}&rdquo;</p>
              </div>

              <div className="card-result dontsay">
                <div className="result-label danger">{t.cardDontSay}</div>
                <p className="result-body">{result.dont_say}</p>
              </div>
              </>
              )}

              <button className="new-msg-btn" onClick={reset}>↩ {t.newMessage}</button>
            </div>
          )}

          <p className="disclaimer">{t.disclaimer}</p>
          {showLegalBanner ? (
            <p className="legal-disclaimer-strong">{t.legalModeBanner}</p>
          ) : (
            <p className="legal-disclaimer">{t.legalDisclaimer}</p>
          )}
        </div>
      </div>
    </>
  );
}
