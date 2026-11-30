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
  href: `/${SchoolRoute}`;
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
  slug: string;
  description: string;
  href: string | null;
};