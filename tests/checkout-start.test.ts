import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { POST as startStripe } from "@/app/api/checkout/route";
import { POST as startPayPal } from "@/app/api/paypal/purchase/start/route";
import { POST as completeStripe } from "@/app/api/stripe/complete/route";

const { create, retrieve, owned, upsert, locale } = vi.hoisted(() => ({
  create: vi.fn(), retrieve: vi.fn(), owned: vi.fn(), upsert: vi.fn(), locale: vi.fn(),
}));
vi.mock("@/lib/request-language", () => ({ requestLanguage: locale }));
vi.mock("@/lib/purchase-access", () => ({ hasPurchasedBook: owned, hasPurchasedResource: owned }));
vi.mock("@/lib/auth-request", () => ({ getUserFromRequest: async () => ({id:"user",email:"user@example.invalid"}) }));
vi.mock("stripe", () => ({ default: class { checkout = { sessions: { create, retrieve } }; } }));
vi.mock("@/lib/paypal-server", () => ({ paypalAccessToken: () => "test", paypalBaseUrl: () => "https://example.invalid" }));
vi.mock("@/lib/supabase-server", () => ({
  getSupabaseServiceClient: () => ({
    from: (table: string) => ({
      select() { return this; }, limit() { return this; }, eq() { return this; }, upsert,
      maybeSingle: async () => ({ data: table === "books" ? {slug:"lumi", price_eur:5.99, title_fr:"Lumi trop gentil"} : null }),
    }),
  }),
}));

const provider = vi.fn();
const order = (fields: object = {}) => new Request("https://preview.example.invalid/api/checkout", {
  method:"POST", body:JSON.stringify({kind:"book",id:"lumi",itemId:"lumi",expectedCents:599,...fields}),
});
beforeEach(() => {
  vi.stubGlobal("fetch", provider);
  vi.stubEnv("VERCEL_ENV","preview");
  vi.stubEnv("STRIPE_SECRET_KEY","sk_test_example");
  vi.stubEnv("PAYPAL_ENVIRONMENT","sandbox");
  vi.stubEnv("NEXT_PUBLIC_SITE_URL","https://production.example.invalid");
  locale.mockResolvedValue("en");
  owned.mockResolvedValue(false);
  create.mockResolvedValue({url:"https://checkout.stripe.com/example"});
  upsert.mockResolvedValue({error:null});
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.resetAllMocks(); });

it("keeps test payments in preview, carries the authenticated price through Stripe and records delivery", async () => {
  expect((await startStripe(order())).status).toBe(200);
  const checkout = create.mock.calls[0][0];
  expect(checkout.locale).toBe("en");
  expect(checkout.success_url).toMatch(/^https:\/\/preview\.example\.invalid\/livres\/lumi\?/);
  expect(checkout.line_items[0].price_data.unit_amount).toBe(599);
  expect(checkout.metadata).toMatchObject({userId:"user",bookId:"lumi",expectedCents:"599"});
  retrieve.mockResolvedValue({...checkout, id:"cs_test", status:"complete",payment_status:"paid",currency:"eur",amount_total:599});
  const response = await completeStripe(order({sessionId:"cs_test",slug:"lumi"}));
  expect(await response.json()).toMatchObject({ok:true,readUrl:"/read/lumi"});
  expect(upsert).toHaveBeenCalledOnce();
});
it("sets the PayPal customer reference, product, French locale and amount on the server", async () => {
  locale.mockResolvedValue("fr");
  provider.mockResolvedValue(Response.json({id:"order",links:[{rel:"approve",href:"https://www.sandbox.paypal.com/example"}]}));
  expect((await startPayPal(order())).status).toBe(200);
  const payload = JSON.parse(provider.mock.calls[0][1].body);
  expect(payload.purchase_units[0]).toMatchObject({reference_id:"book-user",custom_id:"lumi",amount:{currency_code:"EUR",value:"5.99"}});
  expect(payload.application_context.locale).toBe("fr-FR");
});
it.each([startPayPal,startStripe])("stops a duplicate purchase, changed quote or invalid discount before leaving the shop", async start => {
  owned.mockResolvedValueOnce(true);
  expect((await start(order())).status).toBe(409);
  expect((await start(order({expectedCents:399}))).status).toBe(409);
  expect((await start(order({promoCode:"EXPIRED"}))).status).toBe(409);
  expect(provider).not.toHaveBeenCalled();
  expect(create).not.toHaveBeenCalled();
});
it("prevents live Stripe checkout on preview", async () => {
  vi.stubEnv("STRIPE_SECRET_KEY","sk_live_example");
  expect((await startStripe(order())).status).toBe(423);
  expect(create).not.toHaveBeenCalled();
});
