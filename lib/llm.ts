import { resolveOutputLocale, systemPrompt, userPrompt } from "./prompts";
import { isValidResult, type AnalysisResult, type AnalyzeRequest } from "./schema";

const GEMINI_DEFAULT_MODEL = "gemini-2.0-flash";
const OPENAI_DEFAULT_MODEL = "gpt-4o-mini";
const GROQ_DEFAULT_MODEL = "llama-3.3-70b-versatile";
const GROQ_VISION_MODEL = "meta-llama/llama-4-scout-17b-16e-instruct";

interface DataUrlParts { mimeType: string; base64: string; }

function parseDataUrl(dataUrl: string | undefined): DataUrlParts | null {
  if (!dataUrl) return null;
  const match = dataUrl.match(/^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/);
  if (!match) return null;
  return { mimeType: match[1], base64: match[2] };
}

function extractJson(raw: string): unknown {
  const trimmed = raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  try { return JSON.parse(trimmed); } catch { /* fall through */ }
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) {
    try { return JSON.parse(trimmed.slice(start, end + 1)); } catch { /* fall through */ }
  }
  return null;
}

function outLocale(req: AnalyzeRequest) {
  return resolveOutputLocale({ replyLang: req.replyLang, text: req.text, locale: req.locale });
}

function buildUserParts(req: AnalyzeRequest): { text: string; image: DataUrlParts | null } {
  const image = parseDataUrl(req.image);
  const resolved = outLocale(req);
  const text = userPrompt({
    locale: resolved,
    text: req.text,
    relationship: req.relationship,
    length: req.length,
    emoji: req.emoji,
    note: req.note,
    replyLang: resolved,
    refine: req.refine,
    previousReplies: req.previousReplies,
    hasImage: Boolean(image),
    legalMode: req.legalMode,
    analysisMode: req.analysisMode,
  });
  return { text, image };
}

async function callGemini(req: AnalyzeRequest, apiKey: string): Promise<AnalysisResult> {
  const model = process.env.GEMINI_MODEL || GEMINI_DEFAULT_MODEL;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const { text, image } = buildUserParts(req);
  const parts: Array<Record<string, unknown>> = [];
  if (image) parts.push({ inline_data: { mime_type: image.mimeType, data: image.base64 } });
  parts.push({ text });

  const body = {
    system_instruction: { parts: [{ text: systemPrompt(outLocale(req)) }] },
    contents: [{ role: "user", parts }],
    generationConfig: { temperature: 0.4, maxOutputTokens: 1500, responseMimeType: "application/json" },
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);

  const data = (await res.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  const raw = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  const parsed = extractJson(raw);
  if (!isValidResult(parsed)) throw new Error("Gemini returned an unexpected shape");
  return parsed;
}

async function callOpenAI(req: AnalyzeRequest, apiKey: string): Promise<AnalysisResult> {
  const model = process.env.OPENAI_MODEL || OPENAI_DEFAULT_MODEL;
  const { text, image } = buildUserParts(req);

  const content: Array<Record<string, unknown>> = [];
  if (image) content.push({ type: "image_url", image_url: { url: req.image } });
  content.push({ type: "text", text });

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model, temperature: 0.4, max_tokens: 1500,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: systemPrompt(outLocale(req)) }, { role: "user", content }],
    }),
  });

  if (!res.ok) throw new Error(`OpenAI ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const parsed = extractJson(data.choices?.[0]?.message?.content ?? "");
  if (!isValidResult(parsed)) throw new Error("OpenAI returned an unexpected shape");
  return parsed;
}

async function callGroq(req: AnalyzeRequest, apiKey: string): Promise<AnalysisResult> {
  const { text, image } = buildUserParts(req);
  const model = process.env.GROQ_MODEL || (image ? GROQ_VISION_MODEL : GROQ_DEFAULT_MODEL);

  const content: Array<Record<string, unknown>> = [];
  if (image) content.push({ type: "image_url", image_url: { url: req.image } });
  content.push({ type: "text", text });

  const maxTokens = req.analysisMode === "detailed" ? 2500 : 1500;

  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model, temperature: 0.4, max_tokens: maxTokens,
      response_format: { type: "json_object" },
      messages: [{ role: "system", content: systemPrompt(outLocale(req)) }, { role: "user", content }],
    }),
  });

  if (!res.ok) throw new Error(`Groq ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const parsed = extractJson(data.choices?.[0]?.message?.content ?? "");
  if (!isValidResult(parsed)) throw new Error("Groq returned an unexpected shape");
  return parsed;
}

function mockResult(req: AnalyzeRequest): AnalysisResult {
  const detailed = req.analysisMode === "detailed";
  if (req.locale === "tr") {
    return {
      summary: "(DEMO MODU — API anahtarı ayarlanmadı) Mesajınız alındı. Gerçek analiz için .env dosyasına GROQ_API_KEY veya GEMINI_API_KEY ekleyin.",
      subtext: "Bu örnek çıktı, arayüzün nasıl çalıştığını gösterir.",
      if_ignored: "Demo modunda gerçek bir sonuç üretilmez.",
      deadline: null,
      risk: { level: "low", note: "Demo modu — gerçek risk değerlendirmesi yapılmaz." },
      detailed_explanation: detailed
        ? "Demo detaylı açıklama: Mesajın her cümlesi burada sade dille açıklanır. Resmi ifadeler çevrilir, ne istendiği netleştirilir, ton ve aciliyet değerlendirilir."
        : "",
      key_points: detailed
        ? ["Demo madde 1 — mesajın ana isteği", "Demo madde 2 — ima edilen ton", "Demo madde 3 — dikkat edilmesi gereken"]
        : [],
      replies: [
        { label: "Güvenli", text: "Merhaba, mesajınızı aldım. En kısa sürede dönüş yapacağım." },
        { label: "Net", text: "Merhaba, konuyu netleştirmek için birkaç detaya ihtiyacım var. Yazabilir misiniz?" },
        { label: "Kararlı", text: "Merhaba, bu konuda net olmam gerekirse: mevcut koşullarda bunu kabul etmem mümkün değil." },
      ],
      likely_reply: "(Demo) Karşı tarafın olası cevabı burada görünür.",
      dont_say: "Demo modunda gerçek tavsiye verilmez — önce API anahtarını ekleyin.",
    };
  }
  return {
    summary: "(DEMO MODE — no API key set) Add GROQ_API_KEY or GEMINI_API_KEY to .env for real analysis.",
    subtext: "This sample output shows how the interface works.",
    if_ignored: "Demo mode does not produce a real consequence assessment.",
    deadline: null,
    risk: { level: "low", note: "Demo mode — no real risk assessment." },
    detailed_explanation: detailed
      ? "Demo detailed explanation: Each part of the message is broken down in plain language here — jargon translated, what's being asked, tone and urgency assessed."
      : "",
    key_points: detailed
      ? ["Demo point 1 — core ask", "Demo point 2 — underlying tone", "Demo point 3 — watch out for"]
      : [],
    replies: [
      { label: "Safe", text: "Hi, thanks for your message — I'll get back to you shortly." },
      { label: "Clear", text: "Hi, I'd like to clarify a couple of details. Could you let me know when works?" },
      { label: "Firm", text: "Hi, to be clear: I'm not able to agree to this as it stands. Happy to discuss alternatives." },
    ],
    likely_reply: "(Demo) The other person's likely response would appear here.",
    dont_say: "Demo mode gives no real advice — set an API key first.",
  };
}

export async function analyze(req: AnalyzeRequest): Promise<{ result: AnalysisResult; mock: boolean }> {
  const geminiKey = process.env.GEMINI_API_KEY;
  const groqKey = process.env.GROQ_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) return { result: await callGemini(req, geminiKey), mock: false };
  if (groqKey)   return { result: await callGroq(req, groqKey), mock: false };
  if (openaiKey) return { result: await callOpenAI(req, openaiKey), mock: false };
  return { result: mockResult(req), mock: true };
}
