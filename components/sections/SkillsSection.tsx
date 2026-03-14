"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer"),
  { ssr: false }
);
const SkillsOrrery = dynamic(
  () => import("@/components/three/SkillsOrrery"),
  { ssr: false }
);

export default function SkillsSection() {
  const isMobile = useMediaQuery("(max-width: 768px)");

  return (
    <section
      id="skills"
      className="relative bg-bg-tertiary px-4 py-20 sm:px-6 md:px-8 lg:py-28"
    >
      {/* Heading stays inside max-w-6xl for alignment with other sections */}
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          title="Tech Skills"
          subtitle="Technologies I love working with"
        />
      </div>

      {/* 3D Orrery — full width, outside max-w constraint */}
      {!isMobile && (
        <motion.div
          className="mx-auto h-[80vh] w-full"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: "easeOut" }}
        >
          <SceneContainer camera={{ position: [0, 3, 12], fov: 50 }}>
            <SkillsOrrery />
          </SceneContainer>
        </motion.div>
      )}

      {/* Mobile fallback — inside max-w container */}
      {isMobile && (
        <div className="mx-auto max-w-6xl space-y-8">
          {skillCategories.map((category) => (
            <div key={category.name}>
              <h3
                className="mb-3 text-lg font-semibold"
                style={{ color: category.color }}
              >
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full px-3 py-1.5 text-sm font-medium"
                    style={{
                      backgroundColor: `${skill.color}15`,
                      color: skill.color,
                      border: `1px solid ${skill.color}30`,
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
