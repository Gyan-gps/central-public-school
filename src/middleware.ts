import { NextResponse, type NextRequest } from "next/server";
import { getBranchSlugFromHost, getRootHost, getSiteProtocol } from "@/lib/constants/branches";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const branchSlug = getBranchSlugFromHost(request.headers.get("host"));

  if (!branchSlug) {
    return NextResponse.next();
  }

  // Keep admin + API on the apex host only.
  if (pathname.startsWith("/admin") || pathname.startsWith("/api")) {
    return NextResponse.redirect(
      new URL(`${getSiteProtocol()}://${getRootHost()}${pathname}${request.nextUrl.search}`),
    );
  }

  // Avoid double-prefixing if someone hits /azamgarh/... on a subdomain.
  const alreadyPrefixed =
    pathname === `/${branchSlug}` || pathname.startsWith(`/${branchSlug}/`);
  if (alreadyPrefixed) {
    return NextResponse.next();
  }

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname =
    pathname === "/" ? `/${branchSlug}` : `/${branchSlug}${pathname}`;

  return NextResponse.rewrite(rewriteUrl);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets/|.*\\..*).*)",
  ],
};
