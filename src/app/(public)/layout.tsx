import { headers } from "next/headers";
import { Footer } from "@/components/common/Footer";
import { Header } from "@/components/common/Header";
import { StructuredData } from "@/components/shared/StructuredData";
import { getSiteContent } from "@/lib/content-service";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const requestHeaders = await headers();
  const { site } = await getSiteContent(
    requestHeaders.get("x-cps-host"),
    requestHeaders.get("x-cps-tenant"),
  );

  return (
    <div data-site={site.id}>
      <StructuredData site={site} />
      <Header site={site} />
      {children}
      <Footer site={site} />
    </div>
  );
}
