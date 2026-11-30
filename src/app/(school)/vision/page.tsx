import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { VisionPageContent } from "@/components/vision/vision-page-content";

export const metadata: Metadata = {
  title: "Vision",
};

export default function VisionPage() {
  return (
    <>
      <SiteHeader activeRoute="vision" />
      <main>
        <PageHero route="vision" />
        <VisionPageContent />
      </main>
    </>
  );
}
