import {describe,it,expect,vi,beforeEach} from "vitest";
import { initialOffers,normalizeOffers,publicOffers,emptyOffer,offerPath } from "@/lib/parrainage";
const mocks=vi.hoisted(()=>({getUser:vi.fn(),isAdmin:vi.fn(),read:vi.fn(),write:vi.fn(),revalidate:vi.fn()}));
vi.mock("@/lib/auth-request",()=>({getUserFromRequest:mocks.getUser,isAdminUser:mocks.isAdmin}));
vi.mock("@/lib/parrainage-server",()=>({readOffers:mocks.read,writeOffers:mocks.write}));
vi.mock("next/cache",()=>({revalidatePath:mocks.revalidate}));
import {GET,POST} from "@/app/api/admin/parrainage/route";
describe("referrals",()=>{
  it("preserves exact referral link and valid public listing",()=>{
    expect(normalizeOffers(initialOffers)).toEqual(initialOffers);
    expect(initialOffers[0].url).toContain("invite_code=URIPFW&uid=2251799817875819");
    expect(publicOffers(initialOffers,"en")).toHaveLength(1);
    expect(offerPath("en","tripo-ai")).toBe("/parrainage/en/tripo-ai");
  });
  it("keeps drafts hidden, English only when translated",()=>{
    const draft={...initialOffers[0],visible:false};
    expect(publicOffers([draft],"fr")).toEqual([]);
    expect(publicOffers([{...initialOffers[0],descriptionEn:""}],"en")).toEqual([]);
    expect(publicOffers([{...initialOffers[0],descriptionEn:""}],"fr")).toHaveLength(1);
  });
  it("rejects unsafe URLs, duplicate slugs, missing public terms",()=>{
    expect(()=>normalizeOffers([{...initialOffers[0],url:"javascript:alert(1)"}])).toThrow();
    expect(()=>normalizeOffers([{...initialOffers[0],url:"https://abc:secret@example.com"}])).toThrow();
    expect(()=>normalizeOffers([...initialOffers,...initialOffers])).toThrow();
    expect(()=>normalizeOffers([{...initialOffers[0],benefitFr:""}])).toThrow();
    expect(normalizeOffers([{...emptyOffer,slug:"future",brand:"Future",url:"https://example.com"}])).toHaveLength(1);
  });
});
function request(body?:object){return new Request("https://www.visdar.fr/api/admin/parrainage",{method:body?"POST":"GET",headers:{Authorization:"Bearer test","Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});}
describe("admin access",()=>{
  beforeEach(()=>vi.resetAllMocks());
  it("rejects unauthenticated and nonadmin writes",async()=>{
    mocks.getUser.mockResolvedValue(null);
    expect((await GET(request())).status).toBe(401);
    expect((await POST(request({offers:initialOffers,revision:"x"}))).status).toBe(401);
    mocks.getUser.mockResolvedValue({id:"test"});mocks.isAdmin.mockResolvedValue(false);
    expect((await POST(request({offers:initialOffers,revision:"x"}))).status).toBe(403);
    expect(mocks.write).not.toHaveBeenCalled();
  });
  it("writes only validated data and reports conflicts",async()=>{
    mocks.getUser.mockResolvedValue({id:"test"});mocks.isAdmin.mockResolvedValue(true);mocks.write.mockResolvedValue(null);
    expect((await POST(request({offers:initialOffers,revision:"x"}))).status).toBe(409);
    mocks.write.mockResolvedValue({offers:initialOffers,revision:"saved"});
    expect((await POST(request({offers:initialOffers,revision:"x"}))).status).toBe(200);
    expect(mocks.revalidate).toHaveBeenCalledWith("/sitemap.xml");
  });
});
