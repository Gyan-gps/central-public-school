import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/about-page-content";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader activeRoute="about" />
      <main>
        <PageHero route="about" />
        <AboutPageContent />
      </main>
    </>
  );
}
