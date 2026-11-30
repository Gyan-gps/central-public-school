import { BranchFooter } from "@/components/layout/branch-footer";
import { BRANCH_SLUGS } from "@/lib/constants/branches";

type BranchLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ branch: string }>;
};

export function generateStaticParams() {
  return BRANCH_SLUGS.map((branch) => ({ branch }));
}

export default function BranchLayout({ children, params }: BranchLayoutProps) {
  return (
    <div className="app-shell">
      {children}
      <BranchFooter params={params} />
    </div>
  );
}
