export const BRANCH_SLUGS = [
  "azamgarh",
  "bhiwandi",
  "mubarakpur",
  "fariha",
] as const;

export type BranchSlug = (typeof BRANCH_SLUGS)[number];

export const BRANCH_NAMES: Record<BranchSlug, string> = {
  azamgarh: "Azamgarh",
  bhiwandi: "Bhiwandi",
  mubarakpur: "Mubarakpur",
  fariha: "Fariha",
};

export function isBranchSlug(value: string): value is BranchSlug {
  return (BRANCH_SLUGS as readonly string[]).includes(value);
}

/** Apex host including port in local dev, e.g. localhost:3000 */
export function getRootHost() {
  return process.env.NEXT_PUBLIC_ROOT_HOST ?? "localhost:3000";
}

export function getRootHostname() {
  return getRootHost().split(":")[0] ?? "localhost";
}

/** Protocol for branch absolute URLs (http in local, https in production). */
export function getSiteProtocol() {
  return process.env.NEXT_PUBLIC_SITE_PROTOCOL ?? "http";
}

/**
 * Absolute URL for a branch site on its subdomain.
 * Example: http://azamgarh.localhost:3000/about
 */
export function getBranchSiteUrl(slug: BranchSlug, path = "/") {
  const normalizedPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${getSiteProtocol()}://${slug}.${getRootHost()}${normalizedPath}`;
}

/**
 * Extract branch subdomain from a Host header value.
 * Supports `azamgarh.localhost:3000` and `azamgarh.example.com`.
 */
export function getBranchSlugFromHost(hostHeader: string | null): BranchSlug | null {
  if (!hostHeader) return null;

  const hostname = hostHeader.split(":")[0]?.toLowerCase() ?? "";
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") {
    return null;
  }

  if (hostname.endsWith(".localhost")) {
    const subdomain = hostname.slice(0, -".localhost".length);
    return !subdomain.includes(".") && isBranchSlug(subdomain) ? subdomain : null;
  }

  const rootHostname = getRootHostname().toLowerCase();
  if (rootHostname !== "localhost" && hostname.endsWith(`.${rootHostname}`)) {
    const subdomain = hostname.slice(0, -(rootHostname.length + 1));
    return !subdomain.includes(".") && isBranchSlug(subdomain) ? subdomain : null;
  }

  return null;
}
