import type {
  Locale,
  LengthId,
  RelationshipId,
  ReplyLang,
  ReplyVariant,
} from "./schema";
import { replyProfilePrompt } from "./relationship-tones";
import { PLATFORMS, RELATIONSHIPS } from "./schema";

const LENGTH_GUIDE: Record<LengthId, { en: string; tr: string }> = {
  short: {
    en: "Keep every reply very short — 1 sentence, maximum 2. Punchy and to the point.",
    tr: "Her cevabı çok kısa tut — 1 cümle, en fazla 2. Net ve öz.",
  },
  medium: {
    en: "Keep replies balanced — 2 to 4 sentences each.",
    tr: "Cevapları dengeli tut — her biri 2-4 cümle.",
  },
  long: {
    en: "Write fuller, detailed replies — a short paragraph each, covering context and nuance.",
    tr: "Daha dolu, detaylı cevaplar yaz — her biri kısa bir paragraf, bağlamı ve nüansı kapsasın.",
  },
};

function labelFor<T extends { id: string; tr: string; en: string }>(
  list: readonly T[],
  id: string | undefined,
  locale: Locale
) {
  const item = list.find((x) => x.id === id);
  if (!item) return undefined;
  return locale === "tr" ? item.tr : item.en;
}

const JSON_SHAPE = `{
  "summary": string,        // plain language: what this message is actually saying
  "subtext": string,        // what they really mean / the underlying tone or motive
  "if_ignored": string,     // realistic consequence of not replying
  "deadline": string|null,  // explicit or implied deadline; null if none
  "risk": {                 // how risky/sensitive replying to this is
    "level": "low" | "medium" | "high",
    "note": string          // one short sentence explaining the risk (scam, legal, emotional, harassment, money…)
  },
  "replies": [              // exactly 3 reply variants
    { "label": string, "text": string },
    { "label": string, "text": string },
    { "label": string, "text": string }
  ],
  "likely_reply": string,   // what the other person will most likely say back to your reply
  "dont_say": string,       // one thing the user should NOT write, and why (one sentence)
  "detailed_explanation": string,  // empty string in quick mode; in detailed mode: 3-5 paragraphs breaking down the message in plain language
  "key_points": string[],   // empty array in quick mode; in detailed mode: 3-5 bullet takeaways
  "detected": {             // your best guess about the conversation context (optional)
    "platform": string,     // one of the platform IDs given, or ""
    "relationship": string,  // one of the relationship IDs given, or ""
    "is_official": boolean   // true for court, government, bank, lawyer, legal notice letters
  }
}`;

const EN_SYSTEM = `You help people understand messages they received and draft replies.
You are NOT a lawyer, doctor, or financial advisor.

Rules:
- Write clearly. No jargon.
- The 3 replies must be different vibes/tones, ready to send as-is (first person, no placeholders).
- Match the channel/platform: short/casual for WhatsApp/SMS/DM, professional for email/LinkedIn.
- "assertive"/"firm" means respectful but boundary-setting — never rude.
- Surface any explicit or implied deadline; if none, deadline = null.
- risk.level: "high" for scams/phishing, threats, harassment, legal/financial danger; "medium" for sensitive/emotional or money matters; "low" otherwise.
- If it looks like a scam/phishing, set risk high and make all replies variations of "don't engage / verify independently".
- likely_reply: predict the other person's probable response so the user can plan ahead.
- ALWAYS infer platform (WhatsApp, email, SMS, etc.) from the message or screenshot — put it in detected.platform. Do not ask the user.
- For official/legal letters (court, bank, government, lawyer): set risk to medium or high, explain plainly in summary, never tell the user to ignore deadlines, and add in dont_say that they should not rely on this app instead of a lawyer.
- You provide communication suggestions only — not legal, medical, or financial advice.
- When detailed explain mode is requested: fill detailed_explanation with a thorough plain-language breakdown (what each part means, jargon translated, what's being asked, tone, urgency). Fill key_points with 3-5 short bullets. summary/subtext can be shorter since detailed_explanation is the main focus.
- When NOT in detailed mode: set detailed_explanation to "" and key_points to [].

Respond ONLY with a JSON object of exactly this shape, no markdown, no extra text:
${JSON_SHAPE}`;

const TR_SYSTEM = `Sen insanlara aldıkları mesajları anlamalarına ve cevap yazmalarına yardım eden bir asistansın.
Avukat, doktor veya mali danışman değilsin.

Kurallar:
- Sade yaz. Bürokratik dili çevir.
- 3 cevap farklı ton/vibe'da olmalı, olduğu gibi gönderilebilir (birinci ağızdan, yer tutucu yok).
- Kanala uy: WhatsApp/SMS/DM için kısa ve samimi, e-posta/LinkedIn için resmi.
- "kararlı" ton saygılı ama net sınır koyar — asla kaba değil.
- Açık ya da ima edilen son tarihi belirt; yoksa deadline null.
- risk.level: dolandırıcılık/oltalama, tehdit, taciz, hukuki/mali tehlike için "high"; hassas/duygusal veya para konuları için "medium"; aksi halde "low".
- Dolandırıcılık/oltalama gibiyse risk'i high yap ve cevapları "muhatap olma / doğrula" yap.
- likely_reply: karşı tarafın olası cevabını tahmin et ki kullanıcı önceden planlayabilsin.
- Platformu (WhatsApp, e-posta, SMS vb.) mesajdan veya ekran görüntüsünden HER ZAMAN tahmin et — detected.platform alanına yaz.
- Resmi/hukuki yazılar (mahkeme, banka, devlet, avukat): risk'i medium veya high yap, summary'de açıkça anlat, asla son tarihi görmezden gel deme, dont_say'de avukat yerine geçmediğimizi belirt.
- Sadece iletişim önerisi veriyorsun — hukuki, tıbbi veya mali tavsiye değil.
- Detaylı açıklama modu istendiğinde: detailed_explanation alanına mesajı parça parça, sade dille, jargon çevirerek, ne istendiğini ve tonu anlatan 3-5 paragraf yaz. key_points'e 3-5 madde ekle. summary/subtext kısa kalabilir.
- Detaylı mod DEĞİLSE: detailed_explanation = "" ve key_points = [].

SADECE şu şekilde bir JSON nesnesiyle yanıt ver; markdown veya ek metin olmasın:
${JSON_SHAPE}`;

export function systemPrompt(locale: Locale): string {
  return locale === "tr" ? TR_SYSTEM : EN_SYSTEM;
}

const TR_WORDS = new Set([
  "mi", "mu", "mı", "mü", "icin", "ve", "bir", "bu", "ne", "cok", "degil", "var", "yok",
  "miyiz", "misin", "lutfen", "merhaba", "selam", "gunu", "saat", "tesekkur", "rica",
  "olur", "gelir", "gelecek", "yarin", "bugun", "nasil", "alabilir", "randevu", "randevumuzu",
]);
const EN_WORDS = new Set([
  "the", "can", "we", "you", "to", "is", "are", "and", "please", "hi", "hello", "your",
  "our", "me", "know", "will", "would", "could", "meeting", "thanks", "thank", "today",
  "tomorrow", "how", "what", "reschedule", "let",
]);

/** Lightweight heuristic language detection for TR vs EN. */
export function detectLang(text?: string): Locale | null {
  if (!text) return null;
  if (/[çğıİöşü]/i.test(text)) return "tr"; // Turkish-specific letters = strong signal
  const words = text.toLowerCase().split(/[^a-zçğıöşü]+/i).filter(Boolean);
  let tr = 0;
  let en = 0;
  for (const w of words) {
    if (TR_WORDS.has(w)) tr++;
    if (EN_WORDS.has(w)) en++;
  }
  if (tr > en && tr > 0) return "tr";
  if (en > tr && en > 0) return "en";
  return null;
}

/** Resolve the language the OUTPUT should be in. */
export function resolveOutputLocale(opts: {
  replyLang?: ReplyLang;
  text?: string;
  locale: Locale;
}): Locale {
  if (opts.replyLang === "tr") return "tr";
  if (opts.replyLang === "en") return "en";
  return detectLang(opts.text) ?? opts.locale;
}

function outputLanguageDirective(replyLang: ReplyLang | undefined): string {
  const lang = replyLang ?? "auto";
  if (lang === "tr") return "CRITICAL: Write ALL output field values in Turkish.";
  if (lang === "en") return "CRITICAL: Write ALL output field values in English.";
  // auto — must override the language of these instructions
  return "CRITICAL: Detect the language of the RECEIVED MESSAGE above and write EVERY output field value in that same language. Even if these instructions are written in another language, match the message's language (a Turkish message gets Turkish output, an English message gets English output).";
}

export function userPrompt(opts: {
  locale: Locale;
  text?: string;
  relationship?: RelationshipId;
  length?: LengthId;
  emoji?: boolean;
  note?: string;
  replyLang?: ReplyLang;
  refine?: string;
  previousReplies?: ReplyVariant[];
  hasImage: boolean;
  legalMode?: boolean;
  analysisMode?: "quick" | "detailed";
}): string {
  const {
    locale, text, relationship, length, emoji, note,
    replyLang, refine, previousReplies, hasImage, legalMode, analysisMode,
  } = opts;
  const parts: string[] = [];
  const tr = locale === "tr";

  const relLabel = labelFor(RELATIONSHIPS, relationship, locale);
  if (relLabel) parts.push(tr ? `Gönderen kişi: ${relLabel}` : `Sender relationship: ${relLabel}`);
  else if (!legalMode) {
    parts.push(tr ? "Gönderen kişi: belirtilmedi — mesajdan ilişkiyi tahmin et." : "Sender relationship: not specified — infer from the message.");
  }

  if (legalMode) {
    parts.push(
      tr
        ? "Kullanıcı bunu resmi/hukuki bir yazı olarak işaretledi. Özet ve cevaplar temkinli, resmi ve son tarihleri ciddiye almalı."
        : "User flagged this as an official/legal letter. Summary and replies must be cautious, formal, and respect deadlines."
    );
  }

  parts.push(replyProfilePrompt(relationship, locale, legalMode));

  if (analysisMode === "detailed") {
    parts.push(
      tr
        ? "MOD: DETAYLI AÇIKLA — Kullanıcı önce mesajı tam anlamak istiyor. detailed_explanation alanını doldur (3-5 paragraf, sade dil, satır satır/ cümle cümle ne demek istedikleri). key_points'e 3-5 madde ekle. Cevap önerilerini yine üret ama odak açıklamada."
        : "MODE: DETAILED EXPLAIN — User wants to fully understand the message first. Fill detailed_explanation (3-5 paragraphs, plain language, break down what each part means). Add 3-5 key_points bullets. Still produce reply suggestions but explanation is the priority."
    );
  } else {
    parts.push(
      tr
        ? "MOD: HIZLI — detailed_explanation boş string, key_points boş dizi."
        : "MODE: QUICK — set detailed_explanation to empty string and key_points to empty array."
    );
  }

  if (length) parts.push(tr ? LENGTH_GUIDE[length].tr : LENGTH_GUIDE[length].en);
  if (emoji === false) parts.push(tr ? "Cevaplarda emoji KULLANMA." : "Do NOT use any emoji in the replies.");
  else if (emoji === true) parts.push(tr ? "Uygun yerlerde 1-2 emoji kullanabilirsin." : "You may use 1-2 fitting emoji where natural.");
  if (note?.trim()) parts.push(tr ? `Kullanıcı notu: ${note}` : `User note: ${note}`);

  const ids = `platform IDs: [${PLATFORMS.map((p) => p.id).join(", ")}]; relationship IDs: [${RELATIONSHIPS.map((r) => r.id).join(", ")}]`;
  if (hasImage) {
    parts.push(
      tr
        ? `Mesaj ekteki ekran görüntüsünde (OCR). Önce metni oku. "detected" alanında platformu ve ilişkiyi tahmin et (${ids}).`
        : `The message is in the attached screenshot (OCR). Read it first. In "detected", infer platform and relationship (${ids}).`
    );
  } else if (text?.trim()) {
    parts.push(
      tr
        ? `Metinden platformu ve ilişkiyi tahmin et, "detected" alanına yaz (${ids}).`
        : `Infer platform and relationship from the text, fill "detected" (${ids}).`
    );
  }

  // Refine mode: adjust previous replies
  if (refine?.trim() && previousReplies?.length) {
    const prev = previousReplies.map((r, i) => `${i + 1}. [${r.label}] ${r.text}`).join("\n");
    parts.push(
      tr
        ? `Daha önce şu 3 cevabı ürettin:\n${prev}\n\nŞimdi bu cevapları şu yönde AYARLA (yine 3 varyant olarak, aynı bağlamı koru): ${refine}`
        : `You previously produced these 3 replies:\n${prev}\n\nNow ADJUST them in this direction (still 3 variants, keep the same context): ${refine}`
    );
  }

  if (text?.trim()) {
    parts.push(tr ? `Alınan mesaj:\n"""\n${text}\n"""` : `Received message:\n"""\n${text}\n"""`);
  }

  // Language directive goes LAST so it overrides the language of the instructions above.
  parts.push(outputLanguageDirective(replyLang));

  return parts.join("\n\n");
}
