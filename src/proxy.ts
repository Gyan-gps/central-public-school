import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const developmentTenant = request.nextUrl.searchParams.get("tenant");

  if (developmentTenant) {
    requestHeaders.set("x-cps-tenant", developmentTenant);
  }

  requestHeaders.set("x-cps-host", request.headers.get("host") ?? "");
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
