import { NextResponse } from "next/server";
import { getUserFromRequest, isAdminUser } from "@/lib/auth-request";
import { normalizeOffers } from "@/lib/parrainage";
import { readOffers, writeOffers } from "@/lib/parrainage-server";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";
const reply = (body: object, status=200) => NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
async function authorize(req: Request) {
  const user = await getUserFromRequest(req);
  if (!user) return reply({message:"请先登录。"},401);
  if (!await isAdminUser(user, req.headers.get("Authorization")?.replace(/^Bearer /,""))) return reply({message:"仅管理员可以修改。"},403);
  return null;
}
export async function GET(req: Request) {
  const denied = await authorize(req); if(denied) return denied;
  try { return reply(await readOffers()); } catch { return reply({message:"无法读取推荐码，请稍后重试。"},503); }
}
export async function POST(req: Request) {
  const denied = await authorize(req); if(denied) return denied;
  let offers;
  let rev;
  try { const body = await req.json(); rev = body.revision; if(typeof rev !== "string") throw new Error("请刷新管理页面。"); offers = normalizeOffers(body.offers); }
  catch(e) { return reply({message:e instanceof Error?e.message:"无效数据。"},400); }
  try {
    const saved = await writeOffers(offers,rev);
    if (!saved) return reply({message:"已有更新，请刷新页面后重试。"},409);
    revalidatePath("/parrainage/[[...segments]]","page"); revalidatePath("/sitemap.xml");
    return reply(saved);
  } catch { return reply({message:"未能确认保存成功，请刷新后检查。"},503); }
}
