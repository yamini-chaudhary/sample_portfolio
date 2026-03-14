"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface SectionDividerProps {
  variant?: "wave" | "curve" | "tilt";
  flip?: boolean;
}

export default function SectionDivider({
  variant = "wave",
  flip = false,
}: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const paths: Record<string, string> = {
    wave: "M0,64 C320,120 640,0 960,64 C1280,128 1440,32 1440,32 L1440,0 L0,0 Z",
    curve: "M0,96 Q720,0 1440,96 L1440,0 L0,0 Z",
    tilt: "M0,0 L1440,64 L1440,0 L0,0 Z",
  };

  const strokePaths: Record<string, string> = {
    wave: "M0,64 C320,120 640,0 960,64 C1280,128 1440,32 1440,32",
    curve: "M0,96 Q720,0 1440,96",
    tilt: "M0,0 L1440,64",
  };

  return (
    <motion.div
      ref={ref}
      className="relative -my-px w-full overflow-hidden"
      style={{
        transform: flip ? "rotate(180deg)" : undefined,
        y,
      }}
    >
      <svg
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
        className="block h-16 w-full sm:h-20 md:h-28"
      >
        <path
          d={paths[variant]}
          fill="var(--bg-tertiary)"
          fillOpacity="1"
        />
        <motion.path
          d={strokePaths[variant]}
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="2"
          strokeOpacity="0.3"
          style={{ pathLength }}
        />
      </svg>
    </motion.div>
  );
}
