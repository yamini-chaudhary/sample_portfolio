export interface Experience {
  id: string;
  role: string;
  company: string;
  startDate: string;
  endDate: string;
  description: string;
  techTags: string[];
  accentColor: string;
}

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Senior Full-Stack Developer",
    company: "TechCorp Inc.",
    startDate: "Jan 2023",
    endDate: "Present",
    description:
      "Leading frontend architecture for a SaaS platform serving 50k+ users. Built a real-time collaboration feature using WebSockets, and migrated the legacy codebase from JavaScript to TypeScript.",
    techTags: ["React", "Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    accentColor: "#8b5cf6",
  },
  {
    id: "exp-2",
    role: "Full-Stack Developer",
    company: "StartupXYZ",
    startDate: "Jun 2021",
    endDate: "Dec 2022",
    description:
      "Built and shipped a customer-facing dashboard from scratch. Designed REST APIs handling 10k+ requests/day and implemented CI/CD pipelines that reduced deploy time by 60%.",
    techTags: ["React", "Express", "MongoDB", "Docker", "AWS"],
    accentColor: "#f472b6",
  },
  {
    id: "exp-3",
    role: "Frontend Developer",
    company: "DesignStudio Co.",
    startDate: "Aug 2019",
    endDate: "May 2021",
    description:
      "Developed responsive, accessible web applications for agency clients. Collaborated with designers to translate Figma mockups into pixel-perfect interfaces with smooth animations.",
    techTags: ["React", "JavaScript", "Tailwind CSS", "Figma", "Git"],
    accentColor: "#22d3ee",
  },
  {
    id: "exp-4",
    role: "Junior Developer",
    company: "CodeCamp Labs",
    startDate: "Jan 2018",
    endDate: "Jul 2019",
    description:
      "Started my professional journey building internal tools and learning the ropes of full-stack development. Contributed to open-source projects and mentored bootcamp students.",
    techTags: ["JavaScript", "Node.js", "HTML/CSS", "Git"],
    accentColor: "#34d399",
  },
];
