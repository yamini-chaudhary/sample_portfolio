"use client";

import dynamic from "next/dynamic";
import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import { personal } from "@/data/personal";
import { fadeInUp } from "@/lib/animations";
import { useMediaQuery } from "@/lib/hooks/useMediaQuery";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useScrollVelocity } from "@/lib/hooks/useScrollVelocity";

const SceneContainer = dynamic(
  () => import("@/components/three/SceneContainer"),
  { ssr: false }
);
const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function HeroSection() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const scrollVelocityRef = useRef(0);
  const scrollVelocity = useScrollVelocity();

  // Bridge framer-motion MotionValue to a plain ref for R3F
  useEffect(() => {
    const unsub = scrollVelocity.on("change", (v) => {
      scrollVelocityRef.current = v;
    });
    return unsub;
  }, [scrollVelocity]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const sceneScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const show3D = !isMobile && !reduced;

  // Cinematic stagger container
  const heroStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.5,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D Background */}
      {show3D && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.85, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ opacity: sceneOpacity, scale: sceneScale }}
        >
          <SceneContainer
            camera={{ position: [0, 0, 8], fov: 60 }}
            scrollVelocityRef={scrollVelocityRef}
            enablePostProcessing={!reduced}
          >
            <HeroScene />
          </SceneContainer>
        </motion.div>
      )}

      {/* Gradient fallback for mobile or reduced motion */}
      {(isMobile || reduced) && (
        <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-tertiary" />
      )}

      {/* Dark scrim for text readability */}
      {show3D && (
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background:
              "radial-gradient(circle at center, transparent 0%, rgba(15,15,26,0.6) 50%, rgba(15,15,26,0.85) 100%)",
          }}
        />
      )}

      {/* Text overlay */}
      <motion.div
        variants={heroStagger}
        initial="hidden"
        animate="visible"
        className="relative z-10 px-4 text-center"
      >
        <motion.p
          variants={fadeInUp}
          className="mb-4 text-lg text-text-secondary"
        >
          Hey there! I&apos;m {personal.name}
        </motion.p>

      

        <motion.p
          variants={fadeInUp}
          className="mx-auto mb-8 max-w-lg text-text-secondary"
        >
          {personal.tagline}
        </motion.p>

      
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="h-10 w-6 rounded-full border-2 border-text-secondary/30 p-1"
        >
          <div className="mx-auto h-2 w-1 rounded-full bg-accent-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
