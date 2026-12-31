import { isSupabaseConfigured } from "@/lib/supabase/client";
import { createServiceClient } from "@/lib/supabase/admin";
import { slugifyReferralCode } from "@/lib/referral-utils";

export {
  slugifyReferralCode,
  normalizePhone,
  formatCodeDisplayName,
  estimateCommissionTier,
} from "@/lib/referral-utils";

/**
 * Fetches ONLY public display fields ({ code, name }) for an active partner.
 * Never exposes phone, email, or payout_method.
 */
export async function getPublicPartnerByCode(
  code: string
): Promise<{ code: string; name: string } | null> {
  if (!isSupabaseConfigured()) return null;
  const normalized = slugifyReferralCode(code);
  try {
    const supabase = createServiceClient();
    const { data, error } = await supabase
      .from("referral_partners")
      .select("code, name")
      .eq("code", normalized)
      .eq("active", true)
      .maybeSingle();
    if (error || !data) return null;
    return { code: data.code as string, name: data.name as string };
  } catch {
    return null;
  }
}
