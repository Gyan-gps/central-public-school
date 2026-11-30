import { PRIMARY_NAVIGATION } from "@/config/navigation";
import type { BranchSummary, SchoolSiteConfig } from "@/types/school";

const BRANCHES: BranchSummary[] = [
  {
    slug: "azamgarh",
    name: "Azamgarh",
    location: "Jafarpur, Azamgarh",
    status: "active",
  },
  {
    slug: "mubarakpur",
    name: "Mubarakpur",
    location: "Mubarakpur, Uttar Pradesh",
    status: "active",
  },
  {
    slug: "bhiwandi",
    name: "Bhiwandi",
    location: "Bhiwandi, Maharashtra",
    status: "coming-soon",
  },
  {
    slug: "fariha",
    name: "Fariha",
    location: "Fariha, Uttar Pradesh",
    status: "coming-soon",
  },
];

const shared = {
  name: "Central Public School",
  navigation: PRIMARY_NAVIGATION,
  announcement:
    "Our vision is to inspire young minds to learn with devotion, act with discipline and serve with social responsibility.",
};

export const CENTRAL_SITE: SchoolSiteConfig = {
  ...shared,
  id: "central",
  kind: "central",
  hosts: ["centralpublicschool.com", "www.centralpublicschool.com"],
  seo: {
    title: "Central Public School",
    description:
      "Central Public School — empowering confident learners and responsible citizens.",
    canonicalHost: "www.centralpublicschool.com",
  },
  contact: {
    email: "info@centralpublicschool.in",
    phone: "05462-260885",
    address: "Jafarpur, Near Kanshiram Awas Colony, Azamgarh, Uttar Pradesh",
  },
  branches: BRANCHES,
};

export const BRANCH_SITES: SchoolSiteConfig[] = [
  {
    ...CENTRAL_SITE,
    id: "azamgarh",
    kind: "branch",
    branchName: "Azamgarh",
    hosts: ["azamgarh.centralpublicschool.com"],
    seo: {
      title: "Central Public School Azamgarh",
      description:
        "Central Public School Azamgarh, affiliated to CBSE, New Delhi.",
      canonicalHost: "azamgarh.centralpublicschool.com",
    },
  },
  {
    ...CENTRAL_SITE,
    id: "mubarakpur",
    kind: "branch",
    branchName: "Mubarakpur",
    hosts: [
      "mubarakpur.centralpublicschool.com",
      "mubarkour.centralpublicschool.com",
    ],
    seo: {
      title: "Central Public School Mubarakpur",
      description:
        "Central Public School Mubarakpur — a future-ready learning community.",
      canonicalHost: "mubarakpur.centralpublicschool.com",
    },
  },
];
