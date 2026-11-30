import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getSiteContent } from "@/lib/content-service";
import { BranchHome } from "@/components/home/BranchHome";
import { CentralHome } from "@/components/home/CentralHome";
import { InformationPage } from "@/components/pages/InformationPage";
import { NoticesPage } from "@/components/pages/NoticesPage";
import { ContactPage } from "@/components/pages/ContactPage";
import { TcVerificationPage } from "@/components/pages/TcVerificationPage";
import { createPageMetadata } from "@/lib/seo";

const ROUTES = new Set([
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
]);

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug = [] } = await params;
  const requestHeaders = await headers();
  const { site } = await getSiteContent(
    requestHeaders.get("x-cps-host"),
    requestHeaders.get("x-cps-tenant"),
  );
  return createPageMetadata(site, slug.join("/"));
}

export default async function PublicPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  const path = slug.join("/");
  if (!ROUTES.has(path)) notFound();

  const requestHeaders = await headers();
  const { site } = await getSiteContent(
    requestHeaders.get("x-cps-host"),
    requestHeaders.get("x-cps-tenant"),
  );
  if (!path)
    return site.kind === "branch" ? (
      <BranchHome site={site} />
    ) : (
      <CentralHome site={site} />
    );
  if (path === "notices") return <NoticesPage />;
  if (path === "contact-us") return <ContactPage site={site} />;
  if (path === "tc-verification") return <TcVerificationPage />;
  return <InformationPage page={path} />;
}
