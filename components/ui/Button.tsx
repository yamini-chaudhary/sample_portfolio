"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { springSnappy } from "@/lib/animations";
import { useMagnetic } from "@/lib/hooks/useMagnetic";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const reduced = useReducedMotion();
  const { ref, offset, onMouseMove, onMouseLeave } = useMagnetic(0.3, 100);

  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all";
  const variants = {
    primary:
      "bg-gradient-to-r from-accent-primary to-accent-secondary text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]",
    secondary:
      "border border-accent-primary/30 text-accent-primary hover:bg-accent-primary/10",
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      ref={ref as React.Ref<HTMLAnchorElement & HTMLButtonElement>}
      href={href}
      onClick={onClick}
      onMouseMove={reduced ? undefined : onMouseMove}
      onMouseLeave={reduced ? undefined : onMouseLeave}
      className={`${baseStyles} ${variants[variant]} ${className} group`}
      style={reduced ? undefined : { x: offset.x, y: offset.y }}
      whileHover={reduced ? undefined : {
        scale: 1.05,
        boxShadow: variant === "primary"
          ? "0 0 40px rgba(139,92,246,0.5), 0 0 80px rgba(139,92,246,0.2)"
          : "0 0 20px rgba(139,92,246,0.3)",
      }}
      whileTap={reduced ? undefined : { scale: 0.95 }}
      transition={springSnappy}
    >
      {children}
      <motion.span
        className="inline-block"
        initial={{ x: 0 }}
        whileHover={{ x: 4 }}
        transition={springSnappy}
      >
        <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
      </motion.span>
    </Component>
  );
}
