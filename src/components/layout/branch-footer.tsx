import { Suspense } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type BranchFooterProps = {
  params: Promise<{ branch: string }>;
};

async function ResolvedBranchFooter({ params }: BranchFooterProps) {
  const { branch } = await params;

  if (!isBranchSlug(branch)) {
    return <SiteFooter />;
  }

  return <SiteFooter branchName={BRANCH_NAMES[branch]} />;
}

export function BranchFooter({ params }: BranchFooterProps) {
  return (
    <Suspense fallback={<SiteFooter />}>
      <ResolvedBranchFooter params={params} />
    </Suspense>
  );
}
