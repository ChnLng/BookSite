import { describe, expect, it } from "vitest";
import { isUuid } from "../src/lib/database-identifiers";
import { bookIdFromDownload, resourceDownloadMatches } from "../src/lib/purchase-access";

describe("purchase access helpers", () => {
  it("distinguishes database UUIDs from public product slugs", () => {
    expect(isUuid("a64cfd8d-8ca3-42bd-8355-6a6d8d5f72bf")).toBe(true);
    expect(isUuid("echecschinois")).toBe(false);
  });

  it("returns book_id when present", () => {
    expect(
      bookIdFromDownload({
        book_id: "lumi",
        download_url: "/images/lumi_book.pdf",
      }),
    ).toBe("lumi");
  });

  it("derives book id from download_url when book_id is missing", () => {
    expect(
      bookIdFromDownload({
        book_id: null,
        download_url: "/images/jiti_book.pdf",
      }),
    ).toBe("jiti");
  });

  it("returns null when no book reference exists", () => {
    expect(
      bookIdFromDownload({
        book_id: null,
        download_url: null,
      }),
    ).toBeNull();
  });

  it("matches a current resource purchase by UUID", () => {
    expect(resourceDownloadMatches({
      download_kind: "resource",
      resource_id: "resource-uuid",
      payment_status: "paid",
    }, ["resource-uuid", "echecschinois"])).toBe(true);
  });

  it("matches a legacy resource purchase saved with its slug", () => {
    expect(resourceDownloadMatches({
      download_kind: "resource",
      resource_id: null,
      resource_title: "Jeu d'échecs chinois",
      book_id: "echecschinois",
      payment_status: "paid",
    }, ["resource-uuid", "echecschinois"])).toBe(true);
  });

  it("does not restore access to refunded resources", () => {
    expect(resourceDownloadMatches({
      download_kind: "resource",
      resource_id: "resource-uuid",
      payment_status: "refunded",
    }, ["resource-uuid"])).toBe(false);
  });
});

describe("order ownership and delivery", () => {
  it("uses the buyer ID first and a matching email for unlinked purchases only", async () => {
    const { belongsToBuyer } = await import("../src/lib/purchase-owner");
    const buyer = { id: "reader", email: "reader@example.invalid" };
    expect(belongsToBuyer({ user_id:"reader" }, buyer)).toBe(true);
    expect(belongsToBuyer({ user_id:"different", user_email:buyer.email }, buyer)).toBe(false);
    expect(belongsToBuyer({ user_email:"READER@example.invalid" }, buyer)).toBe(true);
    expect(belongsToBuyer({}, {id:"reader"})).toBe(false);
  });

  it("pauses delivery and prevents a new payment while a refund is pending", async () => {
    const { hasDeliveryAccess } = await import("../src/lib/purchase-access");
    const pending = { payment_status:"refund_pending" };
    expect(hasDeliveryAccess(pending)).toBe(false);
    expect(hasDeliveryAccess(pending, true)).toBe(true);
    expect(hasDeliveryAccess({payment_status:"refund_failed"})).toBe(true);
    expect(hasDeliveryAccess({payment_status:"free"})).toBe(true);
    expect(hasDeliveryAccess({payment_status:"paid", refunded_at:"2026-01-01"})).toBe(false);
    expect(hasDeliveryAccess({payment_status:"pending"})).toBe(false);
  });
});
