export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  gradient: string;
  href: string;
  readTime: number;
}

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    title: "Why I Switched to Next.js App Router (And Never Looked Back)",
    excerpt:
      "After years of Pages Router, the App Router felt weird at first — but now I can't imagine going back. Here's what changed my mind.",
    date: "Feb 2026",
    tags: ["Next.js", "React", "Web Dev"],
    gradient: "linear-gradient(135deg, #8b5cf6, #f472b6)",
    href: "#",
    readTime: 6,
  },
  {
    id: "post-2",
    title: "Building 3D Experiences on the Web with React Three Fiber",
    excerpt:
      "You don't need to be a WebGL wizard to create stunning 3D scenes. React Three Fiber makes it as easy as composing components.",
    date: "Jan 2026",
    tags: ["Three.js", "React", "3D"],
    gradient: "linear-gradient(135deg, #22d3ee, #8b5cf6)",
    href: "#",
    readTime: 8,
  },
  {
    id: "post-3",
    title: "The Art of Spring Animations: Making UIs Feel Alive",
    excerpt:
      "Linear animations are boring. Spring physics make everything feel playful and natural. Here's how I approach motion design in React.",
    date: "Dec 2025",
    tags: ["Animation", "Framer Motion", "UI/UX"],
    gradient: "linear-gradient(135deg, #fbbf24, #f472b6)",
    href: "#",
    readTime: 5,
  },
  {
    id: "post-4",
    title: "TypeScript Tricks I Wish I Knew Earlier",
    excerpt:
      "Template literal types, satisfies, discriminated unions — these TypeScript patterns leveled up my code quality overnight.",
    date: "Nov 2025",
    tags: ["TypeScript", "Tips"],
    gradient: "linear-gradient(135deg, #34d399, #22d3ee)",
    href: "#",
    readTime: 7,
  },
  {
    id: "post-5",
    title: "Docker for Frontend Devs: A Gentle Introduction",
    excerpt:
      "If Docker feels intimidating, you're not alone. This guide breaks it down from a frontend developer's perspective.",
    date: "Oct 2025",
    tags: ["Docker", "DevOps", "Tutorial"],
    gradient: "linear-gradient(135deg, #f472b6, #fbbf24)",
    href: "#",
    readTime: 4,
  },
  {
    id: "post-6",
    title: "Designing APIs That Developers Actually Love",
    excerpt:
      "Good API design isn't just about REST conventions. It's about empathy, consistency, and great error messages.",
    date: "Sep 2025",
    tags: ["API Design", "Backend", "Node.js"],
    gradient: "linear-gradient(135deg, #8b5cf6, #34d399)",
    href: "#",
    readTime: 6,
  },
];
