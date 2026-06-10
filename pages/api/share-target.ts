import type { NextApiRequest, NextApiResponse } from "next";
import Busboy from "busboy";
import { SHARE_IMAGE_KEY, SHARE_TEXT_KEY } from "@/lib/share-payload";

export const config = { api: { bodyParser: false } };

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
/** Base64 in sessionStorage must stay under typical ~5 MB quota. */
const MAX_SESSION_BASE64 = 4_500_000;

function escapeForScript(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/</g, "\\u003c")
    .replace(/\n/g, "\\n")
    .replace(/\r/g, "");
}

function redirectHtml(location: string): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${location}"><title>NeDiyim</title></head><body><p style="font-family:sans-serif;text-align:center;padding:2rem">Redirecting…</p><script>window.location.replace("${location}");</script></body></html>`;
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(redirectHtml("/app"));
    return;
  }

  const bb = Busboy({ headers: req.headers, limits: { fileSize: MAX_IMAGE_BYTES } });
  let imageDataUrl: string | null = null;
  const fields: Record<string, string> = {};
  const filePromises: Promise<void>[] = [];

  bb.on("file", (_name, file, info) => {
    if (!info.mimeType.startsWith("image/")) {
      file.resume();
      return;
    }
    const promise = new Promise<void>((resolve) => {
      const chunks: Buffer[] = [];
      file.on("data", (chunk: Buffer) => chunks.push(chunk));
      file.on("limit", () => resolve());
      file.on("error", () => resolve());
      file.on("end", () => {
        if (!imageDataUrl && chunks.length > 0) {
          const mime = info.mimeType || "image/jpeg";
          imageDataUrl = `data:${mime};base64,${Buffer.concat(chunks).toString("base64")}`;
        }
        resolve();
      });
    });
    filePromises.push(promise);
  });

  bb.on("field", (name, value) => {
    fields[name] = value;
  });

  bb.on("error", () => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(redirectHtml("/app?shareError=1"));
  });

  bb.on("finish", async () => {
    await Promise.all(filePromises);

    const textParts = [fields.title, fields.text, fields.url].filter(Boolean);
    const sharedText = textParts.join("\n").trim().slice(0, 8000);

    const scripts: string[] = [];
    if (imageDataUrl && imageDataUrl.length <= MAX_SESSION_BASE64) {
      scripts.push(`sessionStorage.setItem('${SHARE_IMAGE_KEY}', '${escapeForScript(imageDataUrl)}');`);
    }
    if (sharedText) {
      scripts.push(`sessionStorage.setItem('${SHARE_TEXT_KEY}', '${escapeForScript(sharedText)}');`);
    }
    scripts.push("window.location.replace('/app?fromShare=1');");

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(
      `<!DOCTYPE html><html><head><meta charset="utf-8"><title>NeDiyim</title></head><body><p style="font-family:sans-serif;text-align:center;padding:2rem">Importing…</p><script>${scripts.join("")}</script></body></html>`
    );
  });

  req.pipe(bb);
}
