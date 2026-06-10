import { FREE_DAILY_ANALYSES, FREE_DAILY_DETAILED, isProUser } from "./plan";
import type { AnalysisMode } from "./schema";

const QUOTA_KEY = "wdis-quota";

interface QuotaState {
  date: string;
  analyses: number;
  detailed: number;
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function readState(): QuotaState {
  const empty: QuotaState = { date: todayKey(), analyses: 0, detailed: 0 };
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(QUOTA_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as QuotaState;
    if (parsed.date !== todayKey()) return empty;
    return parsed;
  } catch {
    return empty;
  }
}

function writeState(state: QuotaState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(QUOTA_KEY, JSON.stringify(state));
}

export interface QuotaSnapshot {
  isPro: boolean;
  analysesUsed: number;
  analysesLimit: number;
  detailedUsed: number;
  detailedLimit: number;
  remaining: number;
}

export function getQuota(): QuotaSnapshot {
  if (isProUser()) {
    return {
      isPro: true,
      analysesUsed: 0,
      analysesLimit: Infinity,
      detailedUsed: 0,
      detailedLimit: Infinity,
      remaining: Infinity,
    };
  }
  const s = readState();
  return {
    isPro: false,
    analysesUsed: s.analyses,
    analysesLimit: FREE_DAILY_ANALYSES,
    detailedUsed: s.detailed,
    detailedLimit: FREE_DAILY_DETAILED,
    remaining: Math.max(0, FREE_DAILY_ANALYSES - s.analyses),
  };
}

export type QuotaBlockReason = "daily" | "detailed" | null;

export function checkQuota(mode: AnalysisMode): QuotaBlockReason {
  if (isProUser()) return null;
  const s = readState();
  if (s.analyses >= FREE_DAILY_ANALYSES) return "daily";
  if (mode === "detailed" && s.detailed >= FREE_DAILY_DETAILED) return "detailed";
  return null;
}

export function consumeQuota(mode: AnalysisMode): void {
  if (isProUser()) return;
  const s = readState();
  s.analyses += 1;
  if (mode === "detailed") s.detailed += 1;
  writeState(s);
}
