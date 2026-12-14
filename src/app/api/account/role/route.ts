import { getUserFromRequest, isAdminUser } from "@/lib/auth-request";

export async function GET(request: Request) {
  const user = await getUserFromRequest(request);
  return Response.json({ admin: user ? await isAdminUser(user) : false }, {
    status: user ? 200 : 401,
    headers: { "Cache-Control": "private, no-store" },
  });
}
