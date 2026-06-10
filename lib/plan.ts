import type { AnalysisMode, Locale } from "./schema";

/** Free tier — aligned with landing promise. */
export const FREE_DAILY_ANALYSES = 5;
export const FREE_DAILY_DETAILED = 2;

export const PRO_STORAGE_KEY = "wdis-pro";

export interface PlanFeature {
  id: string;
  label: string;
  free: boolean | string;
  pro: boolean | string;
}

export interface PlanPricing {
  weekly: string;
  monthly: string;
  yearly?: string;
}

export function isProUser(): boolean {
  if (typeof window === "undefined") return false;
  return window.localStorage.getItem(PRO_STORAGE_KEY) === "1";
}

export function setProUser(enabled: boolean): void {
  if (typeof window === "undefined") return;
  if (enabled) window.localStorage.setItem(PRO_STORAGE_KEY, "1");
  else window.localStorage.removeItem(PRO_STORAGE_KEY);
}

export function planFeatures(locale: Locale): PlanFeature[] {
  if (locale === "tr") {
    return [
      { id: "replies", label: "Günlük analiz", free: `Günde ${FREE_DAILY_ANALYSES} analiz`, pro: "Sınırsız analiz" },
      { id: "detailed", label: "Detaylı açıklama", free: `Günde ${FREE_DAILY_DETAILED} detaylı açıklama`, pro: "Sınırsız detaylı açıklama" },
      { id: "noprompt", label: "Komut yazmadan akış", free: true, pro: true },
      { id: "copyopen", label: "Kopyala & uygulamada aç", free: true, pro: true },
      { id: "regen", label: "Yeniden üret & ayarla", free: "Limit dahilinde", pro: "Sınırsız yeniden üret" },
      { id: "favorites", label: "Kayıtlı cevaplar", free: "Bu cihazda", pro: "Tüm cihazlarda (yakında)" },
    ];
  }
  return [
    { id: "replies", label: "Daily analyses", free: `${FREE_DAILY_ANALYSES} analyses/day`, pro: "Unlimited analyses" },
    { id: "detailed", label: "Detailed explain", free: `${FREE_DAILY_DETAILED} detailed explains/day`, pro: "Unlimited detailed explain" },
    { id: "noprompt", label: "Zero-prompt flow", free: true, pro: true },
    { id: "copyopen", label: "Copy & open app", free: true, pro: true },
    { id: "regen", label: "Regenerate & refine", free: "Within daily limit", pro: "Unlimited regenerate" },
    { id: "favorites", label: "Saved replies", free: "This device only", pro: "All devices (coming soon)" },
  ];
}

export function planPricing(locale: Locale): PlanPricing {
  if (locale === "tr") {
    return { weekly: "49 ₺", monthly: "99 ₺", yearly: "799 ₺" };
  }
  return { weekly: "$1.99", monthly: "$4.99", yearly: "$39" };
}

export function detailedCountsDouble(mode: AnalysisMode): boolean {
  return mode === "detailed";
}
