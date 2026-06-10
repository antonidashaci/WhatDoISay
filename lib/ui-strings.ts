import type { Locale } from "./schema";

export interface UiStrings {
  brand: string;
  tagline: string;
  privacyBanner: string;
  uploadHeroTitle: string;
  uploadHeroSub: string;
  uploadHeroBtn: string;
  uploadDropHint: string;
  pasteToggleShow: string;
  pasteToggleHide: string;
  pasteLabel: string;
  pastePh: string;
  uploadShot: string;
  uploadHint: string;
  removeImage: string;
  relationshipQ: string;
  relationshipAuto: string;
  tonePreviewLabel: string;
  tonePreviewAuto: string;
  legalModeLabel: string;
  legalModeHint: string;
  legalModeBanner: string;
  officialDetected: string;
  shareImported: string;
  shareError: string;
  shareHint: string;
  analysisModeQ: string;
  analysisModeQuick: string;
  analysisModeDetailed: string;
  analysisModeDetailedHint: string;
  generateBtnDetailed: string;
  generatingDetailed: string;
  cardDetailedExplain: string;
  cardKeyPoints: string;
  showRepliesBtn: string;
  hideRepliesBtn: string;
  copyOpenWhatsapp: string;
  copyOpenInstagram: string;
  copyOpenSms: string;
  copyOpenEmail: string;
  copyOpenApp: string;
  advancedToggle: string;
  advancedToggleHide: string;
  lengthQ: string;
  emojiQ: string;
  emojiOn: string;
  emojiOff: string;
  noteQ: string;
  noteOpt: string;
  notePh: string;
  generateBtn: string;
  generating: string;
  resetBtn: string;
  shortcutHint: string;
  resultsTitle: string;
  cardSummary: string;
  cardSubtext: string;
  cardIfIgnored: string;
  cardDeadline: string;
  noDeadline: string;
  cardReplies: string;
  regenBtn: string;
  copy: string;
  copied: string;
  share: string;
  cardDontSay: string;
  mockBanner: string;
  errorGeneric: string;
  disclaimer: string;
  legalDisclaimer: string;
  newMessage: string;
  // reply language
  replyLangQ: string;
  replyLangAuto: string;
  // risk
  riskLow: string;
  riskMedium: string;
  riskHigh: string;
  // counter-reply
  cardLikelyReply: string;
  // detected
  detectedLabel: string;
  // refine
  refineTitle: string;
  refineShorter: string;
  refineLonger: string;
  refineFirmer: string;
  refineSofter: string;
  refineApology: string;
  refining: string;
  // favorites
  favorites: string;
  noFavorites: string;
  saveFav: string;
  remove: string;
  // speed flow
  tuneToggleShow: string;
  tuneToggleHide: string;
  autoFlowHint: string;
  quotaRemaining: string;
  quotaProBadge: string;
}

const EN: UiStrings = {
  brand: "WhatDoISay",
  tagline: "Screenshot → 3 send-ready replies in ~10 seconds. No prompt to write.",
  privacyBanner: "🔒 Your message is processed once to generate a reply and is never stored on our servers.",
  uploadHeroTitle: "Screenshot the conversation",
  uploadHeroSub: "Fastest way — no copy-paste. Works with WhatsApp, Instagram, email, official letters.",
  uploadHeroBtn: "Upload screenshot",
  uploadDropHint: "or drag & drop here · PNG/JPG · max 5 MB",
  pasteToggleShow: "Or paste text instead",
  pasteToggleHide: "Hide text input",
  pasteLabel: "Paste the message",
  pastePh: "Only if you can't screenshot — paste the text here…",
  uploadShot: "Change screenshot",
  uploadHint: "PNG or JPG, max 5 MB",
  removeImage: "✕",
  relationshipQ: "Who sent it? 👤",
  relationshipAuto: "Skip — auto-detect",
  tonePreviewLabel: "You'll get 3 replies in these styles:",
  tonePreviewAuto: "We'll infer who sent it from the message.",
  legalModeLabel: "Official / legal letter",
  legalModeHint: "Court, bank, government, lawyer notices — extra caution & disclaimer.",
  legalModeBanner: "⚖️ Legal mode — suggestions only. Consult a lawyer before sending anything that could have legal consequences.",
  officialDetected: "Official / legal document detected",
  shareImported: "Screenshot imported from Share — ready to analyze.",
  shareError: "Couldn't import the shared image. Try uploading manually.",
  shareHint: "Tip: On mobile, share a screenshot from Photos or WhatsApp → choose NeDiyim.",
  analysisModeQ: "What do you need? 🎯",
  analysisModeQuick: "Get replies",
  analysisModeDetailed: "Explain in detail",
  analysisModeDetailedHint: "Understand exactly what the message means before choosing a reply.",
  generateBtnDetailed: "Explain this message",
  generatingDetailed: "Breaking down your message…",
  cardDetailedExplain: "Detailed breakdown",
  cardKeyPoints: "Key takeaways",
  showRepliesBtn: "Show reply suggestions ↓",
  hideRepliesBtn: "Hide replies ↑",
  copyOpenWhatsapp: "Copy & open WhatsApp",
  copyOpenInstagram: "Copy & open Instagram",
  copyOpenSms: "Copy & open Messages",
  copyOpenEmail: "Copy & open Email",
  copyOpenApp: "Copy & open app",
  advancedToggle: "More options",
  advancedToggleHide: "Hide options",
  lengthQ: "How long? ✏️",
  emojiQ: "Emoji?",
  emojiOn: "With emoji",
  emojiOff: "No emoji",
  noteQ: "Anything specific?",
  noteOpt: "(optional)",
  notePh: "e.g. stay polite, push back, buy time…",
  generateBtn: "What do I say?",
  generating: "Reading your screenshot…",
  resetBtn: "Reset",
  shortcutHint: "💡 Tip: Cmd/Ctrl+Enter to generate · 1·2·3 to copy replies",
  resultsTitle: "Here are your replies 👇",
  cardSummary: "What they're saying",
  cardSubtext: "What they really mean",
  cardIfIgnored: "If you ignore this",
  cardDeadline: "Deadline",
  noDeadline: "No deadline",
  cardReplies: "Your replies",
  regenBtn: "Regenerate",
  copy: "Copy",
  copied: "Copied!",
  share: "Share",
  cardDontSay: "Don't say this",
  mockBanner: "Demo mode — set GROQ_API_KEY in .env for real analysis.",
  errorGeneric: "Something went wrong. Please try again.",
  disclaimer: "Communication suggestions only — not legal, medical, or financial advice.",
  legalDisclaimer: "For official or legal letters: this is not a substitute for a lawyer. When in doubt, consult a professional before replying.",
  newMessage: "Analyze another message",
  replyLangQ: "Reply language 🌐",
  replyLangAuto: "Auto",
  riskLow: "Low risk",
  riskMedium: "Sensitive — take care",
  riskHigh: "High risk — be careful",
  cardLikelyReply: "They'll probably reply",
  detectedLabel: "Detected",
  refineTitle: "Quick adjust",
  refineShorter: "Shorter",
  refineLonger: "Longer",
  refineFirmer: "Firmer",
  refineSofter: "Softer",
  refineApology: "Add apology",
  refining: "Adjusting…",
  favorites: "Saved replies",
  noFavorites: "No saved replies yet. Tap the heart on a reply to save it.",
  saveFav: "Save",
  remove: "Remove",
  tuneToggleShow: "Fine-tune (optional) ▼",
  tuneToggleHide: "Hide fine-tune ▲",
  autoFlowHint: "Screenshot uploads start analysis automatically.",
  quotaRemaining: "{n} free replies left today",
  quotaProBadge: "Pro ✨",
};

const TR: UiStrings = {
  brand: "NeDiyim",
  tagline: "Ekran görüntüsü → ~10 saniyede 3 göndermeye hazır cevap. Komut yazmak yok.",
  privacyBanner: "🔒 Mesajın sadece cevap üretmek için işlenir, sunucularımızda kaydedilmez.",
  uploadHeroTitle: "Konuşmanın ekran görüntüsünü yükle",
  uploadHeroSub: "En hızlı yol — kopyala-yapıştır yok. WhatsApp, Instagram, e-posta, resmi yazılar.",
  uploadHeroBtn: "Ekran görüntüsü seç",
  uploadDropHint: "veya buraya sürükle · PNG/JPG · en fazla 5 MB",
  pasteToggleShow: "Ya da metin yapıştır",
  pasteToggleHide: "Metin alanını gizle",
  pasteLabel: "Metni yapıştır",
  pastePh: "Ekran görüntüsü alamıyorsan — metni buraya yapıştır…",
  uploadShot: "Görseli değiştir",
  uploadHint: "PNG veya JPG, en fazla 5 MB",
  removeImage: "✕",
  relationshipQ: "Kim gönderdi? 👤",
  relationshipAuto: "Atla — otomatik algıla",
  tonePreviewLabel: "Şu 3 tarzda cevap alacaksın:",
  tonePreviewAuto: "Kim gönderdiğini mesajdan tahmin edeceğiz.",
  legalModeLabel: "Resmi / hukuki yazı",
  legalModeHint: "Mahkeme, banka, devlet, avukat yazıları — ekstra dikkat ve uyarı.",
  legalModeBanner: "⚖️ Hukuki mod — yalnızca öneri. Yasal sonuçları olabilecek bir cevabı göndermeden önce mutlaka uzmana danış.",
  officialDetected: "Resmi / hukuki belge algılandı",
  shareImported: "Paylaşımdan ekran görüntüsü alındı — analiz etmeye hazır.",
  shareError: "Paylaşılan görsel alınamadı. Manuel yüklemeyi dene.",
  shareHint: "İpucu: Mobilde ekran görüntüsünü Fotoğraflar veya WhatsApp'tan paylaş → NeDiyim'i seç.",
  analysisModeQ: "Ne istiyorsun? 🎯",
  analysisModeQuick: "Cevap al",
  analysisModeDetailed: "Detaylı açıkla",
  analysisModeDetailedHint: "Cevap seçmeden önce mesajın tam olarak ne dediğini anla.",
  generateBtnDetailed: "Mesajı açıkla",
  generatingDetailed: "Mesajın detaylı analizi…",
  cardDetailedExplain: "Detaylı açıklama",
  cardKeyPoints: "Önemli noktalar",
  showRepliesBtn: "Cevap önerilerini göster ↓",
  hideRepliesBtn: "Cevapları gizle ↑",
  copyOpenWhatsapp: "Kopyala & WhatsApp'ı aç",
  copyOpenInstagram: "Kopyala & Instagram'ı aç",
  copyOpenSms: "Kopyala & Mesajları aç",
  copyOpenEmail: "Kopyala & E-postayı aç",
  copyOpenApp: "Kopyala & uygulamayı aç",
  advancedToggle: "Diğer seçenekler",
  advancedToggleHide: "Seçenekleri gizle",
  lengthQ: "Ne kadar uzun? ✏️",
  emojiQ: "Emoji?",
  emojiOn: "Emojili",
  emojiOff: "Emojisiz",
  noteQ: "Özel bir isteğin var mı?",
  noteOpt: "(opsiyonel)",
  notePh: "Örn: kibarca reddet, zaman kazan, özür dile…",
  generateBtn: "Ne diyim?",
  generating: "Ekran görüntüsü okunuyor…",
  resetBtn: "Sıfırla",
  shortcutHint: "💡 İpucu: Cmd/Ctrl+Enter ile üret · 1·2·3 tuşları ile kopyala",
  resultsTitle: "İşte cevapların 👇",
  cardSummary: "Ne diyorlar",
  cardSubtext: "Asıl ne demek istiyorlar",
  cardIfIgnored: "Görmezden gelirsen",
  cardDeadline: "Son tarih",
  noDeadline: "Son tarih yok",
  cardReplies: "Cevap seçeneklerin",
  regenBtn: "Yeniden üret",
  copy: "Kopyala",
  copied: "Kopyalandı!",
  share: "Paylaş",
  cardDontSay: "Bunu söyleme",
  mockBanner: "Demo modu — gerçek analiz için .env dosyasına GROQ_API_KEY ekleyin.",
  errorGeneric: "Bir şeyler ters gitti. Lütfen tekrar dene.",
  disclaimer: "Yalnızca iletişim önerisi — hukuki, tıbbi veya mali tavsiye değildir.",
  legalDisclaimer: "Resmi veya hukuki yazılar için: avukat yerine geçmez. Emin değilsen cevap vermeden önce uzmana danış.",
  newMessage: "Başka mesaj analiz et",
  replyLangQ: "Cevap dili 🌐",
  replyLangAuto: "Otomatik",
  riskLow: "Düşük risk",
  riskMedium: "Hassas — dikkatli ol",
  riskHigh: "Yüksek risk — dikkat",
  cardLikelyReply: "Muhtemelen şöyle cevap verir",
  detectedLabel: "Algılanan",
  refineTitle: "Hızlı ayar",
  refineShorter: "Daha kısa",
  refineLonger: "Daha uzun",
  refineFirmer: "Daha sert",
  refineSofter: "Daha kibar",
  refineApology: "Özür ekle",
  refining: "Ayarlanıyor…",
  favorites: "Kayıtlı cevaplar",
  noFavorites: "Henüz kayıtlı cevap yok. Bir cevaptaki kalbe dokunarak kaydet.",
  saveFav: "Kaydet",
  remove: "Sil",
  tuneToggleShow: "İnce ayar (opsiyonel) ▼",
  tuneToggleHide: "İnce ayarı gizle ▲",
  autoFlowHint: "Ekran görüntüsü yüklenince analiz otomatik başlar.",
  quotaRemaining: "Bugün {n} ücretsiz cevap kaldı",
  quotaProBadge: "Pro ✨",
};

export function getStrings(locale: Locale): UiStrings {
  return locale === "tr" ? TR : EN;
}

export interface LandingStrings {
  aiBadge: string;
  heroTitle: string;
  heroAccent: string;
  heroEnd: string;
  heroSub: string;
  ctaStart: string;
  freeDaily: string;
  everyPlatform: string;
  everyPlatformD: string;
  threeVibes: string;
  threeVibesD: string;
  privacyTitle: string;
  privacyD: string;
  footerRights: string;
  privacyLink: string;
  termsLink: string;
  // "why not just ChatGPT" comparison
  compareTitle: string;
  compareSub: string;
  compareChatbotLabel: string;
  compareUsLabel: string;
  compareRow1Chatbot: string;
  compareRow1Us: string;
  compareRow2Chatbot: string;
  compareRow2Us: string;
  compareRow3Chatbot: string;
  compareRow3Us: string;
}

const LANDING_EN: LandingStrings = {
  aiBadge: "For the \"what do I even say?\" moment",
  heroTitle: "What should",
  heroAccent: "I reply",
  heroEnd: "?",
  heroSub: "Screenshot the message — that's it. No prompt to write. In 10 seconds you get what it really means and 3 send-ready replies.",
  ctaStart: "Start Free →",
  freeDaily: "5 free replies/day • No card needed",
  everyPlatform: "No prompt needed",
  everyPlatformD: "Screenshot → 3 replies. No \"explain this and give me options\" typing — every single time.",
  threeVibes: "Send-ready, not a wall of text",
  threeVibesD: "3 labeled replies, right length for the channel. Crush gets flirty, boss gets professional — tap, copy, send.",
  privacyTitle: "Yours only",
  privacyD: "Processed once, never stored. Your boss's email and your DMs stay yours.",
  footerRights: "All rights reserved.",
  privacyLink: "Privacy",
  termsLink: "Terms",
  compareTitle: "Why not just paste it into ChatGPT?",
  compareSub: "You can. But every message becomes a chore.",
  compareChatbotLabel: "Generic chatbot",
  compareUsLabel: "WhatDoISay",
  compareRow1Chatbot: "Write a full prompt every time",
  compareRow1Us: "Screenshot → done. Zero prompting.",
  compareRow2Chatbot: "One long answer to read and trim",
  compareRow2Us: "3 labeled, send-ready replies",
  compareRow3Chatbot: "You re-explain the tone each time",
  compareRow3Us: "Tone auto-matches who sent it",
};

const LANDING_TR: LandingStrings = {
  aiBadge: "\"Buna ne yazsam?\" anı için",
  heroTitle: "Buna ne",
  heroAccent: "cevap versem",
  heroEnd: "ki?",
  heroSub: "Mesajın ekran görüntüsünü at — hepsi bu. Komut yazmak yok. 10 saniyede asıl ne demek istediğini ve göndermeye hazır 3 cevabı al.",
  ctaStart: "Ücretsiz Başla →",
  freeDaily: "Günde 5 ücretsiz cevap • Kart gerekmez",
  everyPlatform: "Komut yazmak yok",
  everyPlatformD: "Ekran görüntüsü → 3 cevap. Her seferinde \"şunu açıkla, seçenek ver\" yazmana gerek yok.",
  threeVibes: "Göndermeye hazır, metin yığını değil",
  threeVibesD: "Etiketli 3 cevap, kanala uygun uzunlukta. Crush'a flörtöz, patrona profesyonel — dokun, kopyala, gönder.",
  privacyTitle: "Sadece senin",
  privacyD: "Bir kez işlenir, kaydedilmez. Patronun maili de DM'in de sadece senin.",
  footerRights: "Tüm hakları saklıdır.",
  privacyLink: "Gizlilik",
  termsLink: "Şartlar",
  compareTitle: "Neden ChatGPT'ye yapıştırmak yerine?",
  compareSub: "Yapabilirsin. Ama her mesaj bir angaryaya dönüşür.",
  compareChatbotLabel: "Sıradan sohbet botu",
  compareUsLabel: "NeDiyim",
  compareRow1Chatbot: "Her seferinde uzun komut yaz",
  compareRow1Us: "Ekran görüntüsü → bitti. Komut yok.",
  compareRow2Chatbot: "Okuyup kırpacağın tek blok metin",
  compareRow2Us: "Etiketli, göndermeye hazır 3 cevap",
  compareRow3Chatbot: "Tonu her defasında baştan anlat",
  compareRow3Us: "Ton, gönderene göre otomatik",
};

export function getLanding(locale: Locale): LandingStrings {
  return locale === "tr" ? LANDING_TR : LANDING_EN;
}

export type ProBlockReason = "daily" | "detailed";

export interface ProStrings {
  pageTitle: string;
  pageSub: string;
  freeLabel: string;
  proLabel: string;
  weekly: string;
  monthly: string;
  yearly: string;
  perWeek: string;
  perMonth: string;
  perYear: string;
  comingSoon: string;
  whyProTitle: string;
  whyProItems: string[];
  paywallTitleDaily: string;
  paywallTitleDetailed: string;
  paywallSub: string;
  paywallBenefits: string[];
  paywallCta: string;
  paywallNote: string;
  backToApp: string;
}

const PRO_EN: ProStrings = {
  pageTitle: "Go Pro",
  pageSub: "For people who hit \"what do I say?\" more than once a day.",
  freeLabel: "Free",
  proLabel: "Pro",
  weekly: "Weekly",
  monthly: "Monthly",
  yearly: "Yearly",
  perWeek: "/ week",
  perMonth: "/ month",
  perYear: "/ year",
  comingSoon: "Payments coming soon — Play Store & web",
  whyProTitle: "Why Pro is worth it",
  whyProItems: [
    "Unlimited panic moments — no daily cap",
    "Unlimited \"explain in detail\" before you reply",
    "Same zero-prompt, send-ready flow you already love",
    "Not paying for smarter AI — paying to skip the prompt every time",
  ],
  paywallTitleDaily: "Daily limit reached",
  paywallTitleDetailed: "Detailed explain limit reached",
  paywallSub: "Free tier covers 5 replies/day. Pro removes the cap for high-stress weeks.",
  paywallBenefits: [
    "Unlimited analyses",
    "Unlimited detailed explain",
    "Unlimited regenerate & refine",
  ],
  paywallCta: "See Pro plans →",
  paywallNote: "Payments not live yet — preview pricing on the Pro page.",
  backToApp: "← Back to app",
};

const PRO_TR: ProStrings = {
  pageTitle: "Pro'ya geç",
  pageSub: "Günde birden fazla \"buna ne yazsam?\" anı yaşayanlar için.",
  freeLabel: "Ücretsiz",
  proLabel: "Pro",
  weekly: "Haftalık",
  monthly: "Aylık",
  yearly: "Yıllık",
  perWeek: "/ hafta",
  perMonth: "/ ay",
  perYear: "/ yıl",
  comingSoon: "Ödeme yakında — Play Store ve web",
  whyProTitle: "Pro neden değer?",
  whyProItems: [
    "Sınırsız panik anı — günlük limit yok",
    "Cevap vermeden önce sınırsız detaylı açıklama",
    "Aynı komutsuz, göndermeye hazır akış",
    "Daha akıllı AI için değil — her seferinde komut yazmamak için",
  ],
  paywallTitleDaily: "Günlük limit doldu",
  paywallTitleDetailed: "Detaylı açıklama limiti doldu",
  paywallSub: "Ücretsiz planda günde 5 cevap var. Pro, yoğun haftalarda limiti kaldırır.",
  paywallBenefits: [
    "Sınırsız analiz",
    "Sınırsız detaylı açıklama",
    "Sınırsız yeniden üret & ayarla",
  ],
  paywallCta: "Pro planları gör →",
  paywallNote: "Ödeme henüz aktif değil — Pro sayfasında fiyat önizlemesi.",
  backToApp: "← Uygulamaya dön",
};

export function getProStrings(locale: Locale): ProStrings {
  return locale === "tr" ? PRO_TR : PRO_EN;
}
