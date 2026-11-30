import type { Metadata } from "next";
import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { MessagePageContent } from "@/components/messages/message-page-content";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type PageProps = { params: Promise<{ branch: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!isBranchSlug(branch)) return {};
  return {
    title: `Founder's Message | Central Public School ${BRANCH_NAMES[branch]}`,
  };
}

export default function FounderPage({ params }: PageProps) {
  return (
    <BranchPageShell params={params} activeRoute="founder">
      <MessagePageContent type="founder" />
    </BranchPageShell>
  );
}
