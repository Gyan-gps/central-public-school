import { BRANCH_SITES, CENTRAL_SITE } from "@/config/branches";
import type { ResolvedSite, SchoolSiteConfig } from "@/types/school";

const ALL_SITES = [CENTRAL_SITE, ...BRANCH_SITES];

function normalizeHost(host: string | null | undefined): string {
  return (host ?? "").split(":")[0].trim().toLowerCase();
}

export function resolveSite(
  host: string | null,
  requestedTenant?: string | null,
): ResolvedSite {
  const normalizedHost = normalizeHost(host);
  const tenant = requestedTenant?.toLowerCase();
  const fromHost = ALL_SITES.find((site) =>
    site.hosts.includes(normalizedHost),
  );
  const fromTenant = tenant
    ? ALL_SITES.find((site) => site.id === tenant)
    : undefined;
  const developmentSubdomain = normalizedHost.endsWith(".localhost")
    ? normalizedHost.slice(0, -".localhost".length)
    : undefined;
  const fromDevelopmentSubdomain = developmentSubdomain
    ? ALL_SITES.find(
        (site) =>
          site.id === developmentSubdomain ||
          site.hosts.some((siteHost) =>
            siteHost.startsWith(`${developmentSubdomain}.`),
          ),
      )
    : undefined;
  const isDevelopmentHost =
    normalizedHost === "localhost" ||
    normalizedHost === "127.0.0.1" ||
    normalizedHost.endsWith(".localhost");

  return {
    site: fromHost ?? fromTenant ?? fromDevelopmentSubdomain ?? CENTRAL_SITE,
    requestedHost: normalizedHost || "localhost",
    isDevelopmentHost,
  };
}

export function getSiteById(id: string): SchoolSiteConfig | undefined {
  return ALL_SITES.find((site) => site.id === id);
}

export function getConfiguredSites(): SchoolSiteConfig[] {
  return ALL_SITES;
}
