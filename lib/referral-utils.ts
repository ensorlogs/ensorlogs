export function slugifyReferralCode(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 28)
    .replace(/-$/g, "");
  return cleaned.length >= 2 ? cleaned : "socio";
}

export function normalizePhone(raw: string | null | undefined): string {
  return (raw ?? "").replace(/\D+/g, "");
}

export function formatCodeDisplayName(code: string): string {
  return code
    .replace(/[-_]+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Tiered referral commission percentage based on closed project value. */
export function estimateCommissionTier(budgetUsd: number): {
  pct: number;
  amount: number;
} {
  const safe = Math.max(0, Number.isFinite(budgetUsd) ? budgetUsd : 0);
  const pct = safe >= 3000 ? 15 : safe >= 1500 ? 12 : 10;
  return { pct, amount: Math.round((safe * pct) / 100) };
}
