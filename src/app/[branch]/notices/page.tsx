import type { Metadata } from "next";
import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { NoticesTable } from "@/components/notices/notices-table";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type PageProps = { params: Promise<{ branch: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!isBranchSlug(branch)) return {};
  return {
    title: `Notice & Circulars | Central Public School ${BRANCH_NAMES[branch]}`,
  };
}

export default function NoticesPage({ params }: PageProps) {
  return (
    <BranchPageShell params={params} activeRoute="notices">
      <NoticesTable />
    </BranchPageShell>
  );
}
