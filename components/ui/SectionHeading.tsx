"use client";

import { motion } from "framer-motion";
import { fadeInScale, springGentle } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 text-center md:mb-16">
      {/* Decorative accent */}
      <motion.div
        variants={fadeInScale}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="mx-auto mb-4 flex items-center justify-center gap-3"
      >
        <div className="h-px w-8 bg-gradient-to-r from-transparent to-accent-primary" />
        <div className="h-2 w-2 rotate-45 bg-accent-primary" />
        <div className="h-px w-8 bg-gradient-to-l from-transparent to-accent-primary" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={springGentle}
        className="gradient-text text-4xl font-black sm:text-5xl"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ ...springGentle, delay: 0.1 }}
          className="mt-3 text-lg font-light text-text-secondary"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
