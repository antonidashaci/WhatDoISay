import type { PlatformId } from "./schema";

const MOBILE_UA = /iPhone|iPad|iPod|Android/i;

export function isMobileDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return MOBILE_UA.test(navigator.userAgent);
}

/** Best-effort deep link or web URL to paste a reply in the detected app. */
export function getPlatformOpenUrl(platform: string | undefined): string {
  const mobile = isMobileDevice();
  switch (platform as PlatformId | undefined) {
    case "whatsapp":
      return mobile ? "whatsapp://send" : "https://web.whatsapp.com/";
    case "instagram":
      return mobile ? "instagram://direct-inbox" : "https://www.instagram.com/direct/inbox/";
    case "sms":
      return "sms:";
    case "email":
      return "mailto:";
    case "linkedin":
      return "https://www.linkedin.com/messaging/";
    case "tinder":
      return mobile ? "tinder://" : "https://tinder.com/app/messages";
    default:
      return mobile ? "whatsapp://send" : "https://web.whatsapp.com/";
  }
}

export type CopyOpenPlatform = PlatformId | "whatsapp" | "instagram" | "generic";

/** Platform used for the primary copy-and-open CTA. */
export function resolveCopyOpenPlatform(detected?: string): CopyOpenPlatform {
  if (detected === "whatsapp" || detected === "instagram") return detected;
  if (detected === "sms" || detected === "email" || detected === "linkedin") return detected as PlatformId;
  return "whatsapp";
}

export async function copyTextAndOpenApp(text: string, platform: string | undefined): Promise<void> {
  await navigator.clipboard.writeText(text);
  const url = getPlatformOpenUrl(platform);
  if (url.startsWith("http")) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    window.location.href = url;
  }
}
