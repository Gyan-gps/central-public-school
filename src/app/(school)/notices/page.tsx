import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { NoticesTable } from "@/components/notices/notices-table";

export const metadata: Metadata = {
  title: "Notice & Circulars",
};

export default function NoticesPage() {
  return (
    <>
      <SiteHeader activeRoute="notices" />
      <main>
        <PageHero route="notices" />
        <NoticesTable />
      </main>
    </>
  );
}
