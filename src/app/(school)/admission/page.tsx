import type { Metadata } from "next";
import { AdmissionPageContent } from "@/components/admission/admission-page-content";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Admission",
};

export default function AdmissionPage() {
  return (
    <>
      <SiteHeader activeRoute="admission" />
      <main>
        <PageHero route="admission" />
        <AdmissionPageContent />
      </main>
    </>
  );
}
