import type { Metadata } from "next";
import { HomePageContent } from "@/components/home/home-page-content";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <>
      <SiteHeader activeRoute="home" />
      <main>
        <PageHero route="home" />
        <HomePageContent />
      </main>
    </>
  );
}
