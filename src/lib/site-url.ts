/**
 * Root domain used for subdomain routing.
 * Local:  localhost:3000 → http://azamgarh.localhost:3000
 * Prod:   centralpublicschool.com → https://azamgarh.centralpublicschool.com
 */
export function getRootDomain(): string {
  return process.env.NEXT_PUBLIC_ROOT_DOMAIN?.trim() || "localhost:3000";
}

export function getSiteProtocol(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_PROTOCOL?.trim();
  if (configured === "http" || configured === "https") {
    return configured;
  }

  const root = getRootDomain();
  const isLocal =
    root.startsWith("localhost") ||
    root.startsWith("127.0.0.1") ||
    root.includes(".localhost");

  return isLocal ? "http" : "https";
}

/** Origin for a branch subdomain, e.g. http://azamgarh.localhost:3000 */
export function getBranchUrl(slug: string): string {
  return `${getSiteProtocol()}://${slug}.${getRootDomain()}`;
}
