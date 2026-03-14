export interface Skill {
  name: string;
  level: number; // 0-100
  color: string;
}

export interface SkillCategory {
  name: string;
  color: string;
  orbitRadius: number;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    color: "#8b5cf6",
    orbitRadius: 3,
    skills: [
      { name: "React", level: 95, color: "#61dafb" },
      { name: "Next.js", level: 90, color: "#eeeef0" },
      { name: "TypeScript", level: 90, color: "#3178c6" },
      { name: "JavaScript", level: 95, color: "#f7df1e" },
      { name: "Tailwind CSS", level: 85, color: "#06b6d4" },
      { name: "HTML/CSS", level: 95, color: "#e34f26" },
    ],
  },
  {
    name: "Backend",
    color: "#f472b6",
    orbitRadius: 5,
    skills: [
      { name: "Node.js", level: 90, color: "#339933" },
      { name: "Express", level: 85, color: "#eeeef0" },
      { name: "REST APIs", level: 90, color: "#22d3ee" },
      { name: "GraphQL", level: 75, color: "#e10098" },
    ],
  },
  {
    name: "Tools & Databases",
    color: "#34d399",
    orbitRadius: 7,
    skills: [
      { name: "MongoDB", level: 85, color: "#47a248" },
      { name: "PostgreSQL", level: 80, color: "#4169e1" },
      { name: "Git", level: 90, color: "#f05032" },
      { name: "Docker", level: 70, color: "#2496ed" },
      { name: "AWS/Vercel", level: 75, color: "#ff9900" },
    ],
  },
];
