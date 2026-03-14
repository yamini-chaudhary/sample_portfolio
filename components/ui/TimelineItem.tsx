"use client";

import { motion } from "framer-motion";
import type { Experience } from "@/data/experience";
import { scaleIn, slideInLeft, slideInRight } from "@/lib/animations";

interface TimelineItemProps {
  experience: Experience;
  index: number;
  isLeft: boolean;
}

export default function TimelineItem({
  experience,
  index,
  isLeft,
}: TimelineItemProps) {
  const isCurrent = experience.endDate === "Present";

  const cardVariant = isLeft ? slideInLeft : slideInRight;

  return (
    <div
      className={`relative flex w-full ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Timeline dot */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="absolute left-[18px] top-6 z-10 h-5 w-5 rounded-full border-2 border-accent-primary bg-bg-primary md:left-1/2 md:-translate-x-1/2"
      >
        <motion.div
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0, 0.5],
          }}
          transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
          className="absolute inset-0 rounded-full bg-accent-primary"
        />
      </motion.div>

      {/* Card */}
      <motion.div
        variants={cardVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className={`glass gradient-border ml-12 w-full overflow-hidden rounded-xl md:ml-0 md:w-[45%] ${
          isLeft ? "" : "md:ml-auto"
        }`}
        style={{
          borderLeft: `3px solid ${experience.accentColor}`,
        }}
      >
        <div className="p-5">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold text-text-primary">
              {experience.role}
            </h3>
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-tertiary/15 px-2.5 py-0.5 text-xs font-medium text-accent-tertiary">
                <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent-tertiary" />
                Current
              </span>
            )}
          </div>
          <p className="mb-1 text-sm font-medium text-accent-primary">
            {experience.company}
          </p>
          <p className="mb-3 text-xs text-text-secondary">
            {experience.startDate} — {experience.endDate}
          </p>
          <p className="mb-3 text-sm leading-relaxed text-text-secondary">
            {experience.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {experience.techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent-primary/10 px-2.5 py-0.5 text-xs font-medium text-accent-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
