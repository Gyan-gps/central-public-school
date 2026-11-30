import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MessagePageContent } from "@/components/messages/message-page-content";

export const metadata: Metadata = {
  title: "Founder's Message",
};

export default function FounderPage() {
  return (
    <>
      <SiteHeader activeRoute="founder" />
      <main>
        <PageHero route="founder" />
        <MessagePageContent type="founder" />
      </main>
    </>
  );
}
