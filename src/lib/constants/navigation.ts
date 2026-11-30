import type { NavigationItem, PageTitle, SchoolRoute } from "@/lib/types/school";

export const SCHOOL_NAVIGATION: NavigationItem[] = [
  { route: "home", href: "/home", label: "Home" },
  { route: "about", href: "/about", label: "About Us" },
  { route: "founder", href: "/founder", label: "Founder's Message" },
  { route: "principal", href: "/principal", label: "Principal's Message" },
  { route: "vision", href: "/vision", label: "Vision" },
  { route: "notices", href: "/notices", label: "Notice & Circulars" },
  { route: "admission", href: "/admission", label: "Admission" },
  { route: "academics", href: "/academics", label: "Academics" },
];

export const PAGE_TITLES: Record<SchoolRoute, PageTitle> = {
  home: {
    eyebrow: "Welcome to the",
    title: "Central Public School Azamgarh",
    summary: "Affiliated to the Central Board of Secondary Education, New Delhi",
  },
  about: {
    eyebrow: "Discover our story",
    title: "About Central Public School",
    summary: "Three decades of learning, discipline and service in Azamgarh.",
  },
  principal: {
    eyebrow: "From the desk of",
    title: "Principal's Message",
    summary: "Shaping character, values and the courage to discover.",
  },
  founder: {
    eyebrow: "A message from our",
    title: "Founder",
    summary: "Our responsibility to students, knowledge and society.",
  },
  vision: {
    eyebrow: "Learn. Lead. Serve.",
    title: "Our Vision",
    summary: "Inspiring confident learners and socially responsible leaders.",
  },
  notices: {
    eyebrow: "School updates",
    title: "Notice & Circulars",
    summary: "Find the latest academic notices, circulars and school updates.",
  },
  admission: {
    eyebrow: "Begin your journey",
    title: "Admission",
    summary: "Applications are accepted from March through July.",
  },
  academics: {
    eyebrow: "Knowledge with purpose",
    title: "Academics",
    summary: "A CBSE curriculum designed for holistic development.",
  },
};

export const SCHOOL_CONTACT = {
  email: "cps.azh@gmail.com",
  infoEmail: "info@centralpublicschool.in",
  phone: "05462-260885",
  phoneDisplay: "05462-260136, 260885, 260883",
  mobileNumbers: "9450831181, 8090620567, 9335239069",
  addressLines: [
    "Jafarpur, Near Kanshiram Awas Colony",
    "Azamgarh, Pin – 276001, Uttar Pradesh",
  ],
} as const;

export const ANNOUNCEMENT_TEXT =
  "Vision of C.P.S. is to inspire young minds to learn with devotion, act with discipline and serve with social responsibility.";