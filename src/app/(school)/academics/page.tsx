import type { Metadata } from "next";
import { AcademicsPageContent } from "@/components/academics/academics-page-content";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Academics",
};

export default function AcademicsPage() {
  return (
    <>
      <SiteHeader activeRoute="academics" />
      <main>
        <PageHero route="academics" />
        <AcademicsPageContent />
      </main>
    </>
  );
}
