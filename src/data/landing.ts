import { BRANCH_THEMES } from "@/lib/constants/branches";
import type { SchoolBranch } from "@/lib/types/school";

export const branches: SchoolBranch[] = [
  {
    name: "Azamgarh",
    slug: "azamgarh",
    affiliation: "Affiliated to C.B.S.E. (10+2) New Delhi",
    location: "Jafarpur, Azamgarh",
    theme: BRANCH_THEMES.azamgarh,
  },
  {
    name: "Bhiwandi",
    slug: "bhiwandi",
    affiliation: "Affiliated to C.B.S.E. (10+2) New Delhi",
    location: "Bhiwandi, Maharashtra",
    theme: BRANCH_THEMES.bhiwandi,
  },
  {
    name: "Mubarakpur",
    slug: "mubarakpur",
    affiliation: "Affiliated to C.B.S.E. (10+2) New Delhi",
    location: "Mubarakpur, Azamgarh",
    theme: BRANCH_THEMES.mubarakpur,
  },
  {
    name: "Phariha",
    slug: "phariha",
    affiliation: "Affiliated to C.B.S.E. (10+2) New Delhi",
    location: "Phariha, Azamgarh",
    theme: BRANCH_THEMES.phariha,
  },
];

export const parentNotices: [day: string, title: string][] = [
  ["07", "CBSE SSC 480 & Above"],
  ["08", "ICSE 450 & Above"],
  ["09", "State Board 400 & Above"],
  ["10", "Scholarship Examination"],
  ["11", "Admissions Open 2025"],
];

export const values: [title: string, text: string][] = [
  [
    "Our Mission",
    "To provide holistic education that develops critical thinking, creativity, and character in the heart of Students.",
  ],
  [
    "Our Vision",
    "To be India’s leading educational institution that shapes global citizens with strong cultural values.",
  ],
  [
    "Our Values",
    "Integrity, excellence, compassion, and respect for diversity and our rich cultural heritage.",
  ],
  [
    "Our Promise",
    "Every student receives personalized attention and opportunities to excel in their academic journey.",
  ],
];

export const toppers: [image: string, name: string, score: string][] = [
  ["01b34.png", "Sandhya Sharma", "98.5%"],
  ["1b5a2.png", "Aarav Mehta", "95.0%"],
  ["6bb96.png", "Nisha Patel", "92.5%"],
  ["fdcf7.png", "Ravi Kumar", "89.0%"],
  ["e40c4.png", "Priya Singh", "94.5%"],
  ["ac081.png", "Vunay Sharma", "98.5%"],
  ["43654.png", "Aarav Mehta", "95.0%"],
  ["59f53.png", "Nisha Patel", "92.5%"],
  ["ba5d0.png", "Ravi Kumar", "89.0%"],
  ["ea498.png", "Priya Singh", "94.5%"],
];

export const activities: [image: string, title: string][] = [
  ["32dff.png", "Our toppers"],
  ["e2a5d.png", "DIGNITARIES"],
  ["267d5.png", "CO-CURRICULAR ACTIVITIES"],
  ["d7840.png", "FACILITIES"],
];
