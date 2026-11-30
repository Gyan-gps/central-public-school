import type { Metadata } from "next";
import { AcademicsPageContent } from "@/components/academics/academics-page-content";
import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type PageProps = { params: Promise<{ branch: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!isBranchSlug(branch)) return {};
  return { title: `Academics | Central Public School ${BRANCH_NAMES[branch]}` };
}

export default function AcademicsPage({ params }: PageProps) {
  return (
    <BranchPageShell params={params} activeRoute="academics">
      <AcademicsPageContent />
    </BranchPageShell>
  );
}
