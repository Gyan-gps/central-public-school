import { SiteFooter } from "@/components/layout/site-footer";

export default function SchoolLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app-shell">
      {children}
      <SiteFooter />
    </div>
  );
}
