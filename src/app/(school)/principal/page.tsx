import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { MessagePageContent } from "@/components/messages/message-page-content";

export const metadata: Metadata = {
  title: "Principal's Message",
};

export default function PrincipalPage() {
  return (
    <>
      <SiteHeader activeRoute="principal" />
      <main>
        <PageHero route="principal" />
        <MessagePageContent type="principal" />
      </main>
    </>
  );
}
