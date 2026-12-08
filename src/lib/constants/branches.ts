export const BRANCH_SLUGS = [
  "azamgarh",
  "bhiwandi",
  "mubarakpur",
  "phariha",
] as const;

export type BranchSlug = (typeof BRANCH_SLUGS)[number];

export const BRANCH_NAMES: Record<BranchSlug, string> = {
  azamgarh: "Azamgarh",
  bhiwandi: "Bhiwandi",
  mubarakpur: "Mubarakpur",
  phariha: "Phariha",
};

export function isBranchSlug(value: string): value is BranchSlug {
  return (BRANCH_SLUGS as readonly string[]).includes(value);
}

/** Apex host including port in local dev, e.g. localhost:3000 or gurukulgps.in */
export function getRootHost() {
  return process.env.NEXT_PUBLIC_ROOT_HOST?.trim() || "localhost:3000";
}

export function getRootHostname() {
  return getRootHost().split(":")[0]?.toLowerCase() || "localhost";
}

function isLocalRootHost(rootHostname: string) {
  return (
    rootHostname === "localhost" ||
    rootHostname === "127.0.0.1" ||
    rootHostname.endsWith(".localhost")
  );
}

/** Protocol for absolute URLs (http in local, https in production). */
export function getSiteProtocol() {
  const configured = process.env.NEXT_PUBLIC_SITE_PROTOCOL?.trim();
  if (configured === "http" || configured === "https") {
    return configured;
  }
  return isLocalRootHost(getRootHostname()) ? "http" : "https";
}

/** Apex/parent site origin, e.g. https://www.gurukulgps.in or http://localhost:3000 */
export function getApexSiteUrl(path = "/") {
  const rootHost = getRootHost();
  const rootHostname = getRootHostname();
  const host = isLocalRootHost(rootHostname)
    ? rootHost
    : `www.${rootHostname}`;
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${getSiteProtocol()}://${host}${normalizedPath}`;
}

/**
 * Absolute URL for a branch site on its subdomain.
 * Example: https://azamgarh.gurukulgps.in/about
 */
export function getBranchSiteUrl(slug: BranchSlug, path = "/") {
  const normalizedPath =
    path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${getSiteProtocol()}://${slug}.${getRootHost()}${normalizedPath}`;
}

/**
 * Extract branch subdomain from a Host header value.
 * Supports azamgarh.localhost:3000 and azamgarh.gurukulgps.in.
 * Ignores apex + www (parent landing).
 */
export function getBranchSlugFromHost(
  hostHeader: string | null,
): BranchSlug | null {
  if (!hostHeader) return null;

  const hostname = hostHeader.split(":")[0]?.toLowerCase() ?? "";
  if (!hostname || hostname === "localhost" || hostname === "127.0.0.1") {
    return null;
  }

  if (hostname.endsWith(".localhost")) {
    const subdomain = hostname.slice(0, -".localhost".length);
    return !subdomain.includes(".") && isBranchSlug(subdomain)
      ? subdomain
      : null;
  }

  const rootHostname = getRootHostname();
  if (isLocalRootHost(rootHostname)) {
    return null;
  }

  if (hostname === rootHostname || hostname === `www.${rootHostname}`) {
    return null;
  }

  if (hostname.endsWith(`.${rootHostname}`)) {
    const subdomain = hostname.slice(0, -(rootHostname.length + 1));
    return !subdomain.includes(".") && isBranchSlug(subdomain)
      ? subdomain
      : null;
  }

  return null;
}
