/**
 * Root domain used for tenant routing.
 * Local:     localhost:3000
 * Vercel:    your-project.vercel.app  (uses ?tenant= until custom domain)
 * Custom:    centralpublicschool.com  (uses azamgarh.centralpublicschool.com)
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

function usesTenantQuery(rootDomain: string): boolean {
  // Nested subdomains like azamgarh.project.vercel.app are not supported by Vercel.
  return (
    process.env.NEXT_PUBLIC_USE_TENANT_QUERY === "true" ||
    rootDomain.endsWith(".vercel.app")
  );
}

/** Origin / URL for a branch site */
export function getBranchUrl(slug: string): string {
  const root = getRootDomain();
  const protocol = getSiteProtocol();

  if (usesTenantQuery(root)) {
    return `${protocol}://${root}?tenant=${encodeURIComponent(slug)}`;
  }

  return `${protocol}://${slug}.${root}`;
}
