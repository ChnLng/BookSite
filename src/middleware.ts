import { NextResponse, type NextRequest } from "next/server";

// The lantern games have no account, upload, or assessment API. Reject writes
// before routing and never read or log the incoming body.
// Regional fallback for the two default interface languages, including multilingual
// francophone countries and French overseas territories. Return a locale only.
const frenchLocaleCountries = new Set(
  "FR BE CH LU MC CA HT BJ BI CM CF TD KM CG CD CI DJ GA GN GQ MG MR RW SN SC TG VU GP MQ GF RE YT PM BL MF NC PF WF".split(" ")
);

export function middleware(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse(null, {
      status: 405,
      headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" },
    });
  }
  if (request.nextUrl.pathname === "/gestes/jeu/locale") {
    const country = request.headers.get("x-vercel-ip-country")?.toUpperCase() ?? "";
    return NextResponse.json({ language: frenchLocaleCountries.has(country) ? "fr" : "en" }, {
      headers: { "Cache-Control": "private, no-store" },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/gestes", "/gestes/jeu/:path*"] };
