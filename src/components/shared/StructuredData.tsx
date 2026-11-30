import { createSchoolJsonLd } from "@/lib/seo";
import type { SchoolSiteConfig } from "@/types/school";

export function StructuredData({ site }: { site: SchoolSiteConfig }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(createSchoolJsonLd(site)).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
