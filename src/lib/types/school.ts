import type { BranchSlug, BranchTheme } from "@/lib/constants/branches";

export type SchoolRoute =
  | "home"
  | "about"
  | "principal"
  | "founder"
  | "vision"
  | "notices"
  | "admission"
  | "academics";

export type NavigationItem = {
  href: "/" | `/${Exclude<SchoolRoute, "home">}`;
  label: string;
  route: SchoolRoute;
};

export type PageTitle = {
  eyebrow: string;
  title: string;
  summary: string;
};

export type NoticeRecord = {
  serial: number;
  circular: string;
  date: string;
  subject: string;
};

export type AcademicStream = {
  title: string;
  subjects: string[];
};

export type SchoolBranch = {
  name: string;
  slug: BranchSlug;
  affiliation: string;
  location: string;
  theme: BranchTheme;
};
