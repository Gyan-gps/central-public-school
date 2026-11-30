import type { Metadata } from "next";
import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { VisionPageContent } from "@/components/vision/vision-page-content";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type PageProps = { params: Promise<{ branch: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!isBranchSlug(branch)) return {};
  return { title: `Vision | Central Public School ${BRANCH_NAMES[branch]}` };
}

export default function VisionPage({ params }: PageProps) {
  return (
    <BranchPageShell params={params} activeRoute="vision">
      <VisionPageContent />
    </BranchPageShell>
  );
}
