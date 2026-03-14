"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";
import Button from "@/components/ui/Button";
import { experiences } from "@/data/experience";

export default function ResumeSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.8", "end 0.6"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionWrapper id="resume">
      <SectionHeading
        title="Resume"
        subtitle="My journey so far"
      />

      {/* Download button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="mb-12 flex justify-center"
      >
        <Button href="/resume.pdf">Download Resume</Button>
      </motion.div>

      {/* Timeline */}
      <div ref={timelineRef} className="relative">
        {/* Center line — scroll animated */}
        <motion.div
          className="absolute left-[22px] top-0 h-full w-0.5 origin-top bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-tertiary md:left-1/2 md:-translate-x-px"
          style={{ scaleY: lineScaleY, opacity: 0.4 }}
        />

        <div className="space-y-10">
          {experiences.map((exp, i) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              index={i}
              isLeft={i % 2 === 0}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
