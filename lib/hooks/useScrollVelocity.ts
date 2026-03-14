"use client";

import { useScroll, useVelocity, useSpring, type MotionValue } from "framer-motion";

export function useScrollVelocity(): MotionValue<number> {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return smoothVelocity;
}
