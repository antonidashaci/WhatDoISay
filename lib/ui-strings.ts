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
}

const EN: UiStrings = {
  brand: "WhatDoISay",
  tagline: "Screenshot the message. Pick who sent it. Get 3 replies in seconds.",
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
};

const TR: UiStrings = {
  brand: "NeDiyim",
  tagline: "Ekran görüntüsünü yükle. Kim gönderdiğini seç. 3 cevap saniyeler içinde hazır.",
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
}

const LANDING_EN: LandingStrings = {
  aiBadge: "AI-powered reply assistant",
  heroTitle: "What should",
  heroAccent: "I reply",
  heroEnd: "?",
  heroSub: "Screenshot the chat. Pick who sent it. 3 tailored replies in 10 seconds — no copy-paste marathon.",
  ctaStart: "Start Free →",
  freeDaily: "5 free replies/day • No card needed",
  everyPlatform: "Every Platform",
  everyPlatformD: "WhatsApp, Email, IG DM, SMS, Tinder — all covered.",
  threeVibes: "3 Tailored Styles",
  threeVibesD: "Crush gets flirty. Boss gets professional. Replies match the relationship — not one-size-fits-all.",
  privacyTitle: "100% Private",
  privacyD: "Processed once, never stored. Your boss's email and your DMs stay yours.",
  footerRights: "All rights reserved.",
  privacyLink: "Privacy",
  termsLink: "Terms",
};

const LANDING_TR: LandingStrings = {
  aiBadge: "Yapay zeka destekli cevap asistanı",
  heroTitle: "Buna ne",
  heroAccent: "cevap versem",
  heroEnd: "ki?",
  heroSub: "Sohbetin ekran görüntüsünü yükle. Kim gönderdiğini seç. 10 saniyede 3 cevap — kopyala-yapıştır derdi yok.",
  ctaStart: "Ücretsiz Başla →",
  freeDaily: "Günde 5 ücretsiz cevap • Kart gerekmez",
  everyPlatform: "Her Platform",
  everyPlatformD: "WhatsApp, Email, Insta DM, SMS, Tinder — hepsi destekli.",
  threeVibes: "3 Kişiye Özel Tarz",
  threeVibesD: "Crush'a flörtöz, patrona profesyonel. İlişkiye göre değişen cevaplar — herkese aynı değil.",
  privacyTitle: "%100 Gizli",
  privacyD: "Bir kez işlenir, kaydedilmez. Patronun maili de DM'in de sadece senin.",
  footerRights: "Tüm hakları saklıdır.",
  privacyLink: "Gizlilik",
  termsLink: "Şartlar",
};

export function getLanding(locale: Locale): LandingStrings {
  return locale === "tr" ? LANDING_TR : LANDING_EN;
}
