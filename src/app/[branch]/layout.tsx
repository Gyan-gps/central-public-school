import { BranchFooter } from "@/components/layout/branch-footer";
import {
  BRANCH_SLUGS,
  getBranchThemeStyle,
  isBranchSlug,
} from "@/lib/constants/branches";

type BranchLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ branch: string }>;
};

export function generateStaticParams() {
  return BRANCH_SLUGS.map((branch) => ({ branch }));
}

export default async function BranchLayout({
  children,
  params,
}: BranchLayoutProps) {
  const { branch } = await params;
  const themeStyle = isBranchSlug(branch)
    ? getBranchThemeStyle(branch)
    : undefined;

  return (
    <div className="app-shell" data-branch={branch} style={themeStyle}>
      {children}
      <BranchFooter params={params} />
    </div>
  );
}
