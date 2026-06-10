import type { NextApiRequest, NextApiResponse } from "next";
import { analyze } from "@/lib/llm";
import type { AnalyzeRequest, AnalyzeResponse, Locale } from "@/lib/schema";

export const config = {
  api: { bodyParser: { sizeLimit: "8mb" } },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<AnalyzeResponse>
) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed" });
    return;
  }

  const body = req.body as Partial<AnalyzeRequest>;
  const locale: Locale = body.locale === "tr" ? "tr" : "en";
  const text = typeof body.text === "string" ? body.text.trim().slice(0, 8000) : "";
  const image =
    typeof body.image === "string" && body.image.startsWith("data:image/")
      ? body.image
      : undefined;

  if (!text && !image) {
    res.status(400).json({
      ok: false,
      error:
        locale === "tr"
          ? "Mesaj metni veya ekran görüntüsü gerekli."
          : "Message text or a screenshot is required.",
    });
    return;
  }

  try {
    const { result, mock } = await analyze({
      locale,
      text: text || undefined,
      image,
      platform: body.platform,
      relationship: body.relationship,
      tone: body.tone,
      length: body.length,
      emoji: typeof body.emoji === "boolean" ? body.emoji : undefined,
      note: typeof body.note === "string" ? body.note.slice(0, 500) : undefined,
      replyLang: body.replyLang,
      refine: typeof body.refine === "string" ? body.refine.slice(0, 200) : undefined,
      previousReplies: Array.isArray(body.previousReplies)
        ? body.previousReplies.slice(0, 3)
        : undefined,
      legalMode: body.legalMode === true,
      analysisMode: body.analysisMode === "detailed" ? "detailed" : "quick",
    });
    res.status(200).json({ ok: true, result, mock });
  } catch (err) {
    console.error("analyze failed:", err instanceof Error ? err.message : err);
    res.status(502).json({
      ok: false,
      error:
        locale === "tr"
          ? "Analiz şu anda yapılamadı. Lütfen tekrar deneyin."
          : "Analysis failed right now. Please try again.",
    });
  }
}
