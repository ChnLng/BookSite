import { applyDiscount } from "@/lib/promo";
import { getSupabaseServiceClient } from "@/lib/supabase-server";

export async function expectedPrice(basePrice: number, promoCode: string) {
  if (!promoCode) return basePrice;
  const supabase = getSupabaseServiceClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("promo_codes")
    .select("discount_type, discount_value, discount_percent, expires_at, valid_from, valid_until, is_active, active")
    .eq("code", promoCode)
    .maybeSingle();

  if (!data || !Boolean(data.is_active ?? data.active)) return null;
  const now = Date.now();
  const validFrom = data.valid_from ? new Date(data.valid_from).getTime() : null;
  const validUntil = data.expires_at
    ? new Date(data.expires_at).getTime()
    : data.valid_until
      ? new Date(data.valid_until).getTime()
      : null;
  if ((validFrom && now < validFrom) || (validUntil && now > validUntil)) return null;

  const type = String(data.discount_type || (data.discount_percent != null ? "percentage" : "free_share"));
  if (type === "free_share") return 0;
  return applyDiscount(basePrice, Number(data.discount_value ?? data.discount_percent ?? 0));
}

export function matchesQuote(amount: number | null, expectedCents?: number) {
  return amount !== null && Number.isFinite(amount) && amount > 0 &&
    (expectedCents === undefined || Math.round(amount * 100) === expectedCents);
}
