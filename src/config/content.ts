import type { SchoolSiteConfig } from "@/types/school";

export interface InformationPageContent {
  eyebrow: string;
  title: string;
  summary: string;
  sections: { heading?: string; paragraphs: string[] }[];
}

export const INFORMATION_PAGES: Record<string, InformationPageContent> = {
  "about-us": {
    eyebrow: "Discover our story",
    title: "About Central Public School",
    summary: "Three decades of learning, discipline and service.",
    sections: [
      {
        paragraphs: [
          "Central Public School was established with a simple purpose: to provide a nurturing, disciplined and forward-looking learning environment for every child.",
          "Set in a calm campus, our school combines strong academic foundations with character building, co-curricular opportunities and a genuine sense of social responsibility.",
        ],
      },
      {
        heading: "Education with purpose",
        paragraphs: [
          "We encourage students to be curious, capable and compassionate. Every classroom is designed to help young learners build confidence, communicate clearly and engage thoughtfully with the world around them.",
        ],
      },
    ],
  },
  "founders-message": {
    eyebrow: "A message from our",
    title: "Founder",
    summary: "Our responsibility to students, knowledge and society.",
    sections: [
      {
        paragraphs: [
          "Central Public School was established in 1994 in a rented building at Sarfuddinpur, near the P.W.D. Office, Azamgarh. Today, the school functions from its own peaceful and spacious campus at Jafarpur.",
          "The continued trust of our families inspires us to make education meaningful, accessible and rooted in values. We remain committed to helping every child realise their potential.",
        ],
      },
    ],
  },
  "principals-message": {
    eyebrow: "From the desk of",
    title: "Principal’s Message",
    summary: "Shaping character, values and the courage to discover.",
    sections: [
      {
        paragraphs: [
          "Education is the process of developing the whole child. Along with knowledge, our students learn self-discipline, empathy, resilience and the confidence to participate in a changing world.",
          "Our teachers work closely with families to create a safe, stimulating and joyful school experience. We invite every learner to explore, question and grow with purpose.",
        ],
      },
    ],
  },
  vision: {
    eyebrow: "Learn. Lead. Serve.",
    title: "Our Vision",
    summary: "Inspiring confident learners and socially responsible leaders.",
    sections: [
      {
        paragraphs: [
          "The vision of Central Public School is to inspire young minds to learn with devotion, act with discipline and serve with social responsibility, tempered with good manners, aesthetic sense and pride.",
        ],
      },
      {
        heading: "What we value",
        paragraphs: [
          "Integrity, excellence, compassion and respect for diversity guide our decisions. We want every child to develop self-confidence and constructive leadership qualities.",
        ],
      },
    ],
  },
  academics: {
    eyebrow: "Knowledge with purpose",
    title: "Academics",
    summary: "A CBSE curriculum designed for holistic development.",
    sections: [
      {
        heading: "A complete learning journey",
        paragraphs: [
          "Our academic programme combines a robust CBSE curriculum with arts, sports, communication skills and practical learning. Students receive guidance appropriate to each stage of their development.",
        ],
      },
      {
        heading: "Senior secondary streams",
        paragraphs: [
          "At the senior secondary level, students can pursue Science, Commerce or Humanities. Vocational opportunities include Mass Media Studies and Geo-Spatial Technology.",
        ],
      },
    ],
  },
  admission: {
    eyebrow: "Begin your journey",
    title: "Admission",
    summary: "Applications are accepted from March through July.",
    sections: [
      {
        heading: "Admission process",
        paragraphs: [
          "Parents may obtain the prescribed Admission Form and prospectus from the school office during working hours. Downloaded forms may also be submitted with the prescribed fee.",
          "Every application must be completed by a parent or guardian and accompanied by the required photographs and supporting records.",
        ],
      },
      {
        heading: "Important note",
        paragraphs: [
          "All admissions are provisional and subject to clearance by the Principal’s Office. The school will communicate the formal schedule for selected students.",
        ],
      },
    ],
  },
};

export function getHomeCopy(site: SchoolSiteConfig) {
  const location = site.branchName ?? "India";
  return {
    title: site.branchName
      ? `Central Public School ${site.branchName}`
      : "Central Public School",
    summary: site.branchName
      ? "Affiliated to the Central Board of Secondary Education, New Delhi"
      : "A family of schools helping young minds learn, lead and serve.",
    location,
  };
}
