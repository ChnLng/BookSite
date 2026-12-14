import type { SupabaseClient } from "@supabase/supabase-js";

type Owner = { user_id?: string | null; user_email?: string | null };
type Purchase = Partial<Record<"book_id" | "resource_id" | "resource_title" | "download_kind" |
  "payment_status" | "created_at" | "refunded_at" | "download_url", string | null>> & { id: string };
type Buyer = { id: string; email?: string | null };

export function belongsToBuyer(row: Owner, buyer: Buyer) {
  // Email is a fallback only for historical purchases without an account ID.
  if (row.user_id) return row.user_id === buyer.id;
  return !!buyer.email && row.user_email?.toLowerCase() === buyer.email.toLowerCase();
}

export async function buyerPurchases(client: SupabaseClient, buyer: Buyer, fields: string) {
  const columns = "user_id,user_email," + fields;
  const [current, legacy] = await Promise.all([
    client.from("downloads").select(columns).eq("user_id", buyer.id),
    buyer.email
      ? client.from("downloads").select(columns).is("user_id", null).ilike("user_email", buyer.email.replace(/[\\_%]/g, "\\$&"))
      : Promise.resolve({ data: [], error: null }),
  ]);
  if (current.error || legacy.error) throw new Error("Achats indisponibles");
  const rows = [...(current.data || []), ...(legacy.data || [])] as unknown as (Owner & Purchase)[];
  const result = new Map<string, Purchase>();
  for (const row of rows) {
    if (!belongsToBuyer(row, buyer)) continue;
    const { user_id, user_email, ...purchase } = row;
    result.set(row.id, purchase);
  }
  return [...result.values()];
}
