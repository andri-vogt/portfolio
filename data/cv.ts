// One role or degree: title in bold with the workload after it, the
// organisation under it; the years and a one-line description beside them.
export type CVEntry = {
  title: string;
  load?: string;
  org: string;
  years: string;
  description: string;
};

export type CV = {
  name: string;
  email: string;
  location: string;
  about: string;
  experience: CVEntry[];
  education: CVEntry[];
  // groups are separated by a blank line: disciplines, tools, languages
  skills: string[][];
};

export const cv: CV = {
  name: "Andri Vogt",
  email: "hello@andrivogt.com",
  location: "Vaduz / Rapperswil",
  about:
    "UX and product designer with five years of experience in healthcare software. Working closely with hospital staff has taught me to design around real users and their daily work.",
  experience: [
    {
      title: "Product Owner",
      load: "40%",
      org: "INNOFORCE Est.",
      years: "2025 – present",
      description:
        "Product ownership of a stock management system for hospitals and clinics.",
    },
    {
      title: "Application Specialist",
      load: "40%",
      org: "INNOFORCE Est.",
      years: "2021 – 2025",
      description:
        "Installations and customer support for a hospital information system used in ENT clinics.",
    },
  ],
  education: [
    {
      title: "BSc Digital Design",
      load: "60%",
      org: "Ostschweizer Fachhochschule",
      years: "2024 – present",
      description:
        "Studies in interaction design, user research and prototyping.",
    },
    {
      title: "BSc Computer Science",
      load: "60%",
      org: "Ostschweizer Fachhochschule",
      years: "2022 – 2024",
      description:
        "Focus on software engineering, database and web development. Moved to Digital Design after four semesters.",
    },
    {
      title: "Matura",
      org: "Liechtensteinisches Gymnasium",
      years: "2021",
      description: "Specialisation in economics",
    },
  ],
  skills: [
    [
      "UX design",
      "Prototyping",
      "User research",
      "Collaborative design",
      "Project management",
      "Databases",
      "Customer support",
    ],
    ["Figma", "HTML / CSS", "SQL"],
    ["German (native)", "English (fluent, C1)", "French (B1)"],
  ],
};
