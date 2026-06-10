import type { Locale, RelationshipId } from "./schema";

export interface ReplyToneSlot {
  id: string;
  tr: string;
  en: string;
}

/** Three reply labels tailored to each relationship dynamic. */
export const RELATIONSHIP_REPLY_PROFILES: Record<RelationshipId, ReplyToneSlot[]> = {
  boss: [
    { id: "professional", tr: "Profesyonel", en: "Professional" },
    { id: "diplomatic", tr: "Diplomatik", en: "Diplomatic" },
    { id: "assertive", tr: "Kararlı", en: "Assertive" },
  ],
  coworker: [
    { id: "friendly", tr: "Samimi", en: "Friendly" },
    { id: "neutral", tr: "Nötr", en: "Neutral" },
    { id: "direct", tr: "Net", en: "Direct" },
  ],
  client: [
    { id: "professional", tr: "Profesyonel", en: "Professional" },
    { id: "warm", tr: "Sıcak", en: "Warm" },
    { id: "firm", tr: "Kararlı", en: "Firm" },
  ],
  friend: [
    { id: "casual", tr: "Rahat", en: "Casual" },
    { id: "funny", tr: "Esprili", en: "Witty" },
    { id: "honest", tr: "Dürüst", en: "Honest" },
  ],
  partner: [
    { id: "warm", tr: "Sıcak", en: "Warm" },
    { id: "playful", tr: "Oyunbaz", en: "Playful" },
    { id: "serious", tr: "Ciddi", en: "Serious" },
  ],
  crush: [
    { id: "flirty", tr: "Flörtöz", en: "Flirty" },
    { id: "witty", tr: "Esprili", en: "Witty" },
    { id: "sweet", tr: "Tatlı", en: "Sweet" },
  ],
  ex: [
    { id: "polite", tr: "Kibar", en: "Polite" },
    { id: "cold", tr: "Soğuk", en: "Cold" },
    { id: "closure", tr: "Kapanış", en: "Closure" },
  ],
  family: [
    { id: "warm", tr: "Sıcak", en: "Warm" },
    { id: "respectful", tr: "Saygılı", en: "Respectful" },
    { id: "direct", tr: "Net", en: "Direct" },
  ],
  stranger: [
    { id: "cautious", tr: "Temkinli", en: "Cautious" },
    { id: "neutral", tr: "Nötr", en: "Neutral" },
    { id: "firm", tr: "Kararlı", en: "Firm" },
  ],
};

/** Default profile when relationship is unknown — AI may still infer from message. */
export const DEFAULT_REPLY_PROFILE: ReplyToneSlot[] = [
  { id: "safe", tr: "Güvenli", en: "Safe" },
  { id: "clear", tr: "Net", en: "Clear" },
  { id: "firm", tr: "Kararlı", en: "Firm" },
];

/** Formal / official letter profile (detected via risk or message type). */
export const OFFICIAL_REPLY_PROFILE: ReplyToneSlot[] = [
  { id: "professional", tr: "Profesyonel", en: "Professional" },
  { id: "formal", tr: "Resmi", en: "Formal" },
  { id: "legal_careful", tr: "Hukuki dikkatli", en: "Legally careful" },
];

export function replyLabelsForRelationship(
  relationship: RelationshipId | undefined,
  locale: Locale,
  legalMode?: boolean
): string[] {
  const profile = legalMode
    ? OFFICIAL_REPLY_PROFILE
    : relationship
      ? RELATIONSHIP_REPLY_PROFILES[relationship]
      : DEFAULT_REPLY_PROFILE;
  return profile.map((s) => (locale === "tr" ? s.tr : s.en));
}

export function replyProfilePrompt(
  relationship: RelationshipId | undefined,
  locale: Locale,
  legalMode?: boolean
): string {
  const labels = replyLabelsForRelationship(relationship, locale, legalMode);
  if (legalMode) {
    if (locale === "tr") {
      return `Bu resmi/hukuki bir yazı. 3 cevabın "label" alanları TAM OLARAK şunlar olmalı (sırayla): "${labels[0]}", "${labels[1]}", "${labels[2]}". Ton resmi ve temkinli olsun; hukuki tavsiye verme, son tarihleri ciddiye al, avukat yerine geçme. detected.is_official = true yap.`;
    }
    return `This is an official/legal letter. Reply "label" fields MUST be exactly (in order): "${labels[0]}", "${labels[1]}", "${labels[2]}". Keep tone formal and cautious — no legal advice, respect deadlines, not a substitute for a lawyer. Set detected.is_official = true.`;
  }
  if (locale === "tr") {
    return relationship
      ? `3 cevabın "label" alanları TAM OLARAK şunlar olmalı (sırayla): "${labels[0]}", "${labels[1]}", "${labels[2]}". Her label'a uygun ton ve içerik yaz.`
      : `Gönderen kişi belirtilmedi — mesajdan ilişkiyi tahmin et (detected.relationship). 3 cevabın "label" alanları şu tarzda olmalı: "${labels[0]}", "${labels[1]}", "${labels[2]}" — bağlama en uygun etiketleri kullan.`;
  }
  return relationship
    ? `The 3 reply "label" fields MUST be exactly (in order): "${labels[0]}", "${labels[1]}", "${labels[2]}". Match tone and content to each label.`
    : `Sender relationship not specified — infer it from the message (detected.relationship). Use reply labels like "${labels[0]}", "${labels[1]}", "${labels[2]}" — pick the best-fit labels for the context.`;
}
