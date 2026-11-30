import type { Metadata } from "next";
import { BranchPageShell } from "@/components/layout/branch-page-shell";
import { HomePageContent } from "@/components/home/home-page-content";
import { BRANCH_NAMES, isBranchSlug } from "@/lib/constants/branches";

type BranchHomePageProps = {
  params: Promise<{ branch: string }>;
};

export async function generateMetadata({
  params,
}: BranchHomePageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!isBranchSlug(branch)) return {};

  return {
    title: `Home | Central Public School ${BRANCH_NAMES[branch]}`,
  };
}

export default function BranchHomePage({ params }: BranchHomePageProps) {
  return (
    <BranchPageShell params={params} activeRoute="home" showBranchInHero>
      <HomePageContent />
    </BranchPageShell>
  );
}
