"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2, Globe, Server, Database, GitBranch, Terminal,
  FileCode, Layers, Cpu, Cloud, Layout, Palette,
} from "lucide-react";
import type { Skill } from "@/data/skills";
import { fadeInScale } from "@/lib/animations";
import { useTilt } from "@/lib/hooks/useTilt";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const skillIconMap: Record<string, React.ReactNode> = {
  React: <Code2 size={16} />,
  "Next.js": <Layers size={16} />,
  TypeScript: <FileCode size={16} />,
  JavaScript: <Terminal size={16} />,
  "Tailwind CSS": <Palette size={16} />,
  "HTML/CSS": <Layout size={16} />,
  "Node.js": <Server size={16} />,
  Express: <Globe size={16} />,
  "REST APIs": <Globe size={16} />,
  GraphQL: <Cpu size={16} />,
  MongoDB: <Database size={16} />,
  PostgreSQL: <Database size={16} />,
  Git: <GitBranch size={16} />,
  Docker: <Server size={16} />,
  "AWS/Vercel": <Cloud size={16} />,
};

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  const viewRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(viewRef, { once: true, margin: "-50px" });
  const reduced = useReducedMotion();
  const { ref: tiltRef, tilt, onMouseMove, onMouseLeave } = useTilt(8);

  return (
    <motion.div
      ref={viewRef}
      variants={fadeInScale}
      className="glass gradient-border rounded-xl p-4 transition-shadow hover:glow-violet"
      style={{ perspective: "800px" }}
    >
      <div
        ref={tiltRef}
        onMouseMove={reduced ? undefined : onMouseMove}
        onMouseLeave={reduced ? undefined : onMouseLeave}
        style={reduced ? undefined : {
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-medium text-text-primary">
            <span style={{ color: skill.color }}>
              {skillIconMap[skill.name] ?? <Code2 size={16} />}
            </span>
            {skill.name}
          </span>
          <span className="text-xs text-text-secondary">{skill.level}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/5">
          <motion.div
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}cc)`,
              boxShadow: `0 0 12px ${skill.color}66`,
            }}
            initial={{ width: 0 }}
            animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
              delay: reduced ? 0 : index * 0.05 + 0.3,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
}
