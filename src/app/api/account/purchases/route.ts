import { buyerPurchases } from "@/lib/purchase-owner";
import { NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth-request";
import { getSupabaseServiceClient } from "@/lib/supabase-server";

export async function GET(request: Request) {
  const user = await getUserFromRequest(request);
  const supabase = getSupabaseServiceClient();
  if (!user) return NextResponse.json({ ok: false, message: "Connexion requise." }, { status: 401 });
  if (!supabase) return NextResponse.json({ ok: false, message: "Service indisponible." }, { status: 503 });
  const fields = "id, download_kind, book_id, book_title, resource_id, resource_title, resource_file_id, download_url, amount_paid, currency, payment_status, paid_at, refunded_at, invoice_number, download_count, last_downloaded_at, created_at";
  try {
    const purchases = await buyerPurchases(supabase, user, fields);
    purchases.sort((a,b) => (b.created_at || "").localeCompare(a.created_at || ""));
    return NextResponse.json({ ok: true, purchases }, { headers: { "Cache-Control":"private, no-store" } });
  } catch {
    return NextResponse.json({ok:false, message:"Achats indisponibles."}, {status:503});
  }
}
