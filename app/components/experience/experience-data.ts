export type ExperienceEntry = {
  type: "work" | "education" ;  
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
};

export const experiences: ExperienceEntry[] = [
  {
    type: "work",
    title: "Full Stack Developer",
    company: "Xiamen QIAO SHENG MDT Infotech Ltd.",
    period: "Nov 2024 - Jul 2026",
    description:
      "Independently designed, built and deployed an end-to-end shuttle booking platform, covering authentication, database design, third-party API integration and AWS deployment.",
    technologies: ["Nuxt", "TypeScript", "Node.js", "FastAPI", "AWS"],
  },

  {
    type: "education",
    title: "Bachelor of Software Engineering",
    company: "Huaqiao University Xiamen China",
    period: "Sep 2020 - Jul 2024",
    description: "Studied software engineering fundamentals including data structures,Object-Oriented Programming (Java), algorithms, databases, software design and web development..",
    technologies: ["Java", "SQL", "Software Engineering"],
  },
];