export type Locale = "en" | "tr";

export const PLATFORMS = [
  { id: "whatsapp",  emoji: "💬", tr: "WhatsApp",        en: "WhatsApp" },
  { id: "email",     emoji: "✉️", tr: "E-posta",          en: "Email" },
  { id: "instagram", emoji: "📸", tr: "Instagram DM",     en: "Instagram DM" },
  { id: "sms",       emoji: "📱", tr: "SMS",              en: "SMS" },
  { id: "tinder",    emoji: "🔥", tr: "Tinder / Bumble",  en: "Tinder / Bumble" },
  { id: "linkedin",  emoji: "💼", tr: "LinkedIn",         en: "LinkedIn" },
  { id: "other",     emoji: "✨", tr: "Diğer",            en: "Other" },
] as const;

export const RELATIONSHIPS = [
  { id: "boss",     emoji: "👔", tr: "Patron",       en: "Boss" },
  { id: "coworker", emoji: "🧑‍💻", tr: "İş arkadaşı",  en: "Coworker" },
  { id: "client",   emoji: "🤝", tr: "Müşteri",      en: "Client" },
  { id: "friend",   emoji: "😎", tr: "Arkadaş",      en: "Friend" },
  { id: "partner",  emoji: "💘", tr: "Sevgili",       en: "Partner" },
  { id: "crush",    emoji: "👀", tr: "Hoşlandığım",   en: "Crush" },
  { id: "ex",       emoji: "💔", tr: "Eski sevgili",  en: "Ex" },
  { id: "family",   emoji: "👨‍👩‍👧", tr: "Aile",          en: "Family" },
  { id: "stranger", emoji: "🫥", tr: "Tanımadığım",   en: "Stranger" },
] as const;

export const TONES = [
  { id: "formal",    emoji: "🎩", color: "oklch(0.55 0.18 250)", tr: "Resmi",       en: "Formal" },
  { id: "friendly",  emoji: "😊", color: "oklch(0.65 0.18 80)",  tr: "Samimi",      en: "Friendly" },
  { id: "funny",     emoji: "😂", color: "oklch(0.62 0.22 50)",  tr: "Esprili",     en: "Funny" },
  { id: "cold",      emoji: "🧊", color: "oklch(0.55 0.12 220)", tr: "Soğuk",       en: "Cold" },
  { id: "flirty",    emoji: "💋", color: "oklch(0.62 0.24 0)",   tr: "Flörtöz",     en: "Flirty" },
  { id: "sorry",     emoji: "🙏", color: "oklch(0.55 0.15 160)", tr: "Özür",        en: "Apologetic" },
  { id: "reject",    emoji: "🚫", color: "oklch(0.52 0.18 290)", tr: "Nazik red",   en: "Polite no" },
  { id: "assertive", emoji: "💪", color: "oklch(0.55 0.18 250)", tr: "Kararlı",     en: "Assertive" },
] as const;

export const LENGTHS = [
  { id: "short",  emoji: "⚡", tr: "Kısa",  en: "Short" },
  { id: "medium", emoji: "↔️", tr: "Orta",  en: "Medium" },
  { id: "long",   emoji: "📝", tr: "Uzun",  en: "Long" },
] as const;

export type PlatformId = typeof PLATFORMS[number]["id"];
export type RelationshipId = typeof RELATIONSHIPS[number]["id"];
export type ToneId = typeof TONES[number]["id"];
export type LengthId = typeof LENGTHS[number]["id"];

export type RiskLevel = "low" | "medium" | "high";
export type ReplyLang = "auto" | "tr" | "en";
/** Quick = standard summary + replies; detailed = deep explanation before replies. */
export type AnalysisMode = "quick" | "detailed";

export interface RiskInfo {
  level: RiskLevel;
  note: string;
}

export interface DetectedContext {
  platform?: string;
  relationship?: string;
  /** True when the message looks like an official/legal/formal letter. */
  is_official?: boolean;
}

export interface AnalysisResult {
  summary: string;
  subtext: string;
  if_ignored: string;
  deadline: string | null;
  risk: RiskInfo;
  replies: ReplyVariant[];
  likely_reply: string;
  dont_say: string;
  detected?: DetectedContext;
  /** Present when analysisMode is detailed — line-by-line / paragraph deep dive. */
  detailed_explanation?: string;
  /** Bullet takeaways when analysisMode is detailed. */
  key_points?: string[];
}

export interface ReplyVariant {
  label: string;
  text: string;
}

export interface AnalyzeRequest {
  text?: string;
  /** base64 data URL of a screenshot */
  image?: string;
  locale: Locale;
  platform?: PlatformId;
  relationship?: RelationshipId;
  tone?: ToneId;
  length?: LengthId;
  emoji?: boolean;
  note?: string;
  /** language for the generated output values; "auto" matches the incoming message */
  replyLang?: ReplyLang;
  /** one-tap adjustment instruction applied to previous replies */
  refine?: string;
  /** previous replies passed as context when refining */
  previousReplies?: ReplyVariant[];
  /** User opted into formal/legal letter handling (stronger disclaimers + reply profile). */
  legalMode?: boolean;
  /** quick = default; detailed = expanded explanation before replies. */
  analysisMode?: AnalysisMode;
}

export interface AnalyzeResponse {
  ok: boolean;
  result?: AnalysisResult;
  mock?: boolean;
  error?: string;
}

export function isValidResult(value: unknown): value is AnalysisResult {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  const risk = v.risk as Record<string, unknown> | undefined;
  const riskOk =
    typeof risk === "object" &&
    risk !== null &&
    (risk.level === "low" || risk.level === "medium" || risk.level === "high") &&
    typeof risk.note === "string";
  return (
    typeof v.summary === "string" &&
    typeof v.subtext === "string" &&
    typeof v.if_ignored === "string" &&
    (v.deadline === null || typeof v.deadline === "string") &&
    riskOk &&
    Array.isArray(v.replies) &&
    (v.replies as unknown[]).length >= 1 &&
    typeof v.likely_reply === "string" &&
    typeof v.dont_say === "string" &&
    (v.detailed_explanation === undefined || typeof v.detailed_explanation === "string") &&
    (v.key_points === undefined || Array.isArray(v.key_points))
  );
}
