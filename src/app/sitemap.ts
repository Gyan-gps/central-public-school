import type { MetadataRoute } from "next";
import { SITE_PATHS, siteUrl } from "@/lib/seo";
import { getConfiguredSites } from "@/lib/tenant";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return getConfiguredSites().flatMap((site) =>
    SITE_PATHS.map((path) => ({
      url: siteUrl(site, path),
      lastModified,
      changeFrequency: path === "" || path === "notices" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path === "admission" ? 0.9 : 0.7,
    })),
  );
}
