export type SiteKind = "central" | "branch";

export interface SeoConfig {
  title: string;
  description: string;
  canonicalHost: string;
  locale?: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  address: string;
  mapUrl?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface BranchSummary {
  slug: string;
  name: string;
  location: string;
  status: "active" | "coming-soon";
}

export interface SchoolSiteConfig {
  id: string;
  kind: SiteKind;
  name: string;
  branchName?: string;
  hosts: string[];
  seo: SeoConfig;
  contact: ContactDetails;
  navigation: NavigationItem[];
  branches: BranchSummary[];
  announcement: string;
}

export interface ResolvedSite {
  site: SchoolSiteConfig;
  requestedHost: string;
  isDevelopmentHost: boolean;
}
