import { buyerPurchases } from "./purchase-owner";
import type { SupabaseClient } from "@supabase/supabase-js";
import { bookPdfPath, extractBookSlugFromPdfAsset, normalizeBookPdfAsset } from "./book-assets";

type PurchaseCheckParams = {
  userId: string;
  email?: string | null;
  forCheckout?: boolean;
  bookId: string;
};

type ResourcePurchaseCheckParams = {
  userId: string;
  email?: string | null;
  forCheckout?: boolean;
  resourceId: string;
  resourceSlug?: string | null;
};

export function hasDeliveryAccess(row: { payment_status?: string | null; refunded_at?: string | null }, forCheckout = false) {
  if (row.refunded_at) return false;
  // A pending refund pauses downloads and must not trigger a second payment.
  if (row.payment_status === "refund_pending") return forCheckout;
  return row.payment_status === "paid" || row.payment_status === "free" || row.payment_status === "refund_failed";
}

function expectedPdfPath(bookId: string) {
  return bookPdfPath(bookId);
}

function normalizePdfPath(url: string | null | undefined) {
  return normalizeBookPdfAsset(url);
}

function downloadMatchesBook(
  row: { book_id?: string | null; download_url?: string | null; payment_status?: string | null; refunded_at?: string | null },
  bookId: string,
  pdfPath: string,
  forCheckout = false,
) {
  if (!hasDeliveryAccess(row, forCheckout)) {
    return false;
  }
  if (row.book_id === bookId) {
    return true;
  }

  const normalizedUrl = normalizePdfPath(row.download_url);

  if (normalizedUrl === pdfPath) {
    return true;
  }

  return bookIdFromDownload(row) === bookId;
}

async function matchDownload(
  supabase: SupabaseClient,
  params: PurchaseCheckParams,
) {
  const { userId, email, bookId } = params;
  const pdfPath = expectedPdfPath(bookId);
  const rows = await buyerPurchases(supabase, {id:userId, email}, "id, book_id, download_url, payment_status, refunded_at");
  return rows.some(row => downloadMatchesBook(row, bookId, pdfPath, params.forCheckout));
}

export async function hasPurchasedBook(
  supabase: SupabaseClient,
  params: PurchaseCheckParams,
): Promise<boolean> {
  return matchDownload(supabase, params);
}

export function bookIdFromDownload(record: {
  book_id?: string | null;
  download_url?: string | null;
}) {
  if (record.book_id) {
    return record.book_id;
  }

  return extractBookSlugFromPdfAsset(record.download_url);
}

export function resourceDownloadMatches(
  row: {
    resource_id?: string | null;
    resource_title?: string | null;
    book_id?: string | null;
    download_kind?: string | null;
    payment_status?: string | null;
    refunded_at?: string | null;
  },
  resourceIds: string[],
  forCheckout = false,
) {
  if (!hasDeliveryAccess(row, forCheckout)) {
    return false;
  }
  if (row.resource_id && resourceIds.includes(row.resource_id)) {
    return true;
  }

  // Compatibility for resource orders created before downloads.resource_id was
  // introduced. They were sometimes stored with the resource slug in book_id.
  return Boolean(
    !row.resource_id
      && row.book_id
      && resourceIds.includes(row.book_id)
      && (row.download_kind === "resource" || row.resource_title),
  );
}

export async function hasPurchasedResource(
  supabase: SupabaseClient,
  params: ResourcePurchaseCheckParams,
): Promise<boolean> {
  const { userId, email, resourceId, resourceSlug } = params;
  const resourceIds = Array.from(new Set([resourceId, resourceSlug].filter(Boolean) as string[]));
  const fields = "id, resource_id, resource_title, book_id, download_kind, payment_status, refunded_at";
  const rows = await buyerPurchases(supabase, {id:userId, email}, fields);
  return rows.some(row => resourceDownloadMatches(row, resourceIds, params.forCheckout));
}
