import type { Metadata } from "next";
import type { SchoolSiteConfig } from "@/types/school";

export const SITE_PATHS = [
  "",
  "about-us",
  "founders-message",
  "principals-message",
  "vision",
  "notices",
  "admission",
  "academics",
  "contact-us",
  "tc-verification",
];

export function siteUrl(site: SchoolSiteConfig, path = ""): string {
  return `https://${site.seo.canonicalHost}/${path}`.replace(
    /\/$/,
    path ? "" : "/",
  );
}

export function createPageMetadata(
  site: SchoolSiteConfig,
  path: string,
): Metadata {
  const label = path
    ? path
        .split("-")
        .map((word) => word[0]?.toUpperCase() + word.slice(1))
        .join(" ")
    : site.seo.title;
  const title = path ? `${label} | ${site.seo.title}` : site.seo.title;
  const url = siteUrl(site, path);
  const description = path
    ? `${label} at ${site.name}${site.branchName ? ` ${site.branchName}` : ""}. ${site.seo.description}`
    : site.seo.description;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      siteName: site.name,
      images: [
        {
          url: siteUrl(site, "assets/7d375.png"),
          width: 1280,
          height: 720,
          alt: `${site.name} campus`,
        },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function createSchoolJsonLd(site: SchoolSiteConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "School",
    name: site.branchName ? `${site.name} ${site.branchName}` : site.name,
    url: siteUrl(site),
    logo: siteUrl(site, "assets/fbb6e.png"),
    description: site.seo.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.contact.address,
      addressCountry: "IN",
    },
    sameAs: [],
  };
}
