import { NextResponse, type NextRequest } from "next/server";

const TENANT_COOKIE = "cps-tenant";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  const queryTenant = request.nextUrl.searchParams.get("tenant")?.trim();
  const cookieTenant = request.cookies.get(TENANT_COOKIE)?.value?.trim();
  const tenant = queryTenant || cookieTenant;

  if (tenant) {
    requestHeaders.set("x-cps-tenant", tenant.toLowerCase());
  }

  requestHeaders.set("x-cps-host", request.headers.get("host") ?? "");

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (queryTenant) {
    // Persist tenant so header/footer/nav links keep the branch without ?tenant= on every URL.
    response.cookies.set(TENANT_COOKIE, queryTenant.toLowerCase(), {
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
