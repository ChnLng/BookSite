import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type Stripe from "stripe";
import { matchesQuote } from "@/lib/order-price";
import { recordStripePurchase } from "@/lib/stripe-purchases";
import { POST as confirmPayPal } from "@/app/api/paypal/complete/route";

const { insert, upsert, customer, db } = vi.hoisted(() => ({
  insert: vi.fn(), upsert: vi.fn(), customer: vi.fn(), db: vi.fn(),
}));
vi.mock("@/lib/auth-request", () => ({ getUserFromRequest: customer }));
vi.mock("@/lib/supabase-server", () => ({ getSupabaseServiceClient: () => ({ from: db }) }));
vi.mock("@/lib/paypal-server", () => ({ paypalAccessToken: () => "test", paypalBaseUrl: () => "https://example.invalid" }));

const amount = { value: "5.99", currency_code: "EUR" };
const unit = { reference_id: "book-user", custom_id: "lumi", amount };
const capture = { id: "capture", status: "COMPLETED", amount };
const api = vi.fn();
const confirm = () => confirmPayPal(new Request("http://localhost/api/paypal/complete", {
  method: "POST", body: JSON.stringify({ bookId: "lumi", orderId: "order" }),
}));
beforeEach(() => {
  vi.stubGlobal("fetch", api);
  customer.mockResolvedValue({ id: "user", email: "reader@example.invalid" });
  db.mockImplementation((table: string) => ({
    select() { return this; }, limit() { return this; }, eq() { return this; }, insert, upsert,
    maybeSingle: async () => ({ data: table === "books" ? { slug: "lumi", price_eur: 5.99 } : null }),
  }));
  insert.mockResolvedValue({ error: null });
  upsert.mockResolvedValue({ error: null });
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.resetAllMocks(); });

it("blocks stale, zero and invalid prices", () => {
  expect(matchesQuote(5.99,599)).toBe(true);
  for (const price of [null, 0, NaN, 6, 5.01]) expect(matchesQuote(price,599)).toBe(false);
});
it("blocks live PayPal on a preview", async () => {
  vi.stubEnv("VERCEL_ENV", "preview");
  vi.stubEnv("PAYPAL_ENVIRONMENT", "live");
  expect((await confirm()).status).toBe(423);
  expect(api).not.toHaveBeenCalled();
});
it("requires a user before confirming", async () => {
  customer.mockResolvedValue(null);
  expect((await confirm()).status).toBe(401);
  expect(api).not.toHaveBeenCalled();
});
it.each([{reference_id:"book-other"}, {custom_id:"jiti"}, {amount:{...amount,value:"0.01"}}, {amount:{...amount,currency_code:"USD"}}])("rejects mismatched PayPal orders before capture %o", async change => {
  api.mockResolvedValueOnce(Response.json({ id:"order", status:"APPROVED", purchase_units:[{...unit,...change}] }));
  expect((await confirm()).status).toBe(409);
  expect(api).toHaveBeenCalledTimes(1);
  expect(insert).not.toHaveBeenCalled();
});
it("captures a matching order with an idempotency key before delivery", async () => {
  api.mockResolvedValueOnce(Response.json({ id:"order", status:"APPROVED", purchase_units:[unit] }))
    .mockResolvedValueOnce(Response.json({ status:"COMPLETED", purchase_units:[{ payments:{captures:[capture]} }] }));
  expect((await confirm()).status).toBe(200);
  expect(api.mock.calls[1][1].headers["PayPal-Request-Id"]).toBe("capture-order");
  expect(insert).toHaveBeenCalledWith(expect.objectContaining({book_id:"lumi", paypal_capture_id:"capture", user_id:"user", amount_paid:5.99}));
});

const stripe = { id:"cs_test", status:"complete", payment_status:"paid", amount_total:599, currency:"eur", client_reference_id:"user",
  metadata:{ downloadKind:"book", userId:"user", bookId:"lumi", expectedCents:"599" } } as unknown as Stripe.Checkout.Session;
it.each([{amount_total:9}, {client_reference_id:"other"}, {currency:"usd"}, {payment_status:"unpaid"}])("rejects inconsistent Stripe confirmation %o", async change => {
  await expect(recordStripePurchase({...stripe,...change} as Stripe.Checkout.Session)).rejects.toThrow();
  expect(upsert).not.toHaveBeenCalled();
});
it("does not overwrite an existing refunded Stripe row on a repeated callback", async () => {
  await recordStripePurchase(stripe);
  expect(upsert).toHaveBeenCalledWith(expect.objectContaining({book_id:"lumi", user_id:"user",amount_paid:5.99}), {onConflict:"stripe_session_id",ignoreDuplicates:true});
});
