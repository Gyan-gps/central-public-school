import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/page-hero";
import { SiteHeader } from "@/components/layout/site-header";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";
import type { SchoolRoute } from "@/lib/types/school";

type BranchPageShellProps = {
  params: Promise<{ branch: string }>;
  activeRoute: SchoolRoute;
  showBranchInHero?: boolean;
  children: ReactNode;
};

function BranchPageFallback({ activeRoute }: { activeRoute: SchoolRoute }) {
  return (
    <>
      <SiteHeader activeRoute={activeRoute} />
      <main>
        <PageHero route={activeRoute} />
        <div className="section" aria-hidden>
          <div className="container" style={{ minHeight: 240 }} />
        </div>
      </main>
    </>
  );
}

async function ResolvedBranchPage({
  params,
  activeRoute,
  showBranchInHero = false,
  children,
}: BranchPageShellProps) {
  const { branch } = await params;

  if (!isBranchSlug(branch)) {
    notFound();
  }

  const branchName = BRANCH_NAMES[branch];

  return (
    <>
      <SiteHeader activeRoute={activeRoute} branchName={branchName} />
      <main>
        <PageHero
          route={activeRoute}
          branchName={showBranchInHero ? branchName : undefined}
        />
        {children}
      </main>
    </>
  );
}

export function BranchPageShell(props: BranchPageShellProps) {
  return (
    <Suspense fallback={<BranchPageFallback activeRoute={props.activeRoute} />}>
      <ResolvedBranchPage {...props} />
    </Suspense>
  );
}
