import { NextResponse, type NextRequest } from "next/server";

// The lantern games have no account, upload, or assessment API. Reject writes
// before routing and never read or log the incoming body.
export function middleware(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new NextResponse(null, {
      status: 405,
      headers: { Allow: "GET, HEAD", "Cache-Control": "no-store" },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: ["/gestes", "/gestes/jeu/:path*"] };
