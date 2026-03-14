"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, ArrowUp, Heart } from "lucide-react";
import { personal } from "@/data/personal";
import { staggerContainer, scaleIn, fadeInUp, fadeIn } from "@/lib/animations";

const socialIcons: Record<string, React.ReactNode> = {
  github: <Github size={18} />,
  linkedin: <Linkedin size={18} />,
  twitter: <Twitter size={18} />,
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-transparent bg-bg-primary px-4 py-10">
      {/* Gradient top border with pulse */}
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-primary to-transparent"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center"
      >
        {/* Social icons */}
        <motion.div variants={fadeIn} className="flex gap-4">
          {Object.entries(personal.socials).map(([name, url]) => (
            <motion.a
              key={name}
              variants={scaleIn}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-text-secondary transition-all hover:border-accent-primary/50 hover:text-accent-primary hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]"
              aria-label={name}
            >
              {socialIcons[name]}
            </motion.a>
          ))}
        </motion.div>

        {/* Back to top */}
        <motion.button
          variants={fadeInUp}
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent-primary"
          whileHover={{ y: -3, scale: 1.1 }}
        >
          <motion.span
            whileHover={{ y: [0, -3, 0] }}
            transition={{ repeat: Infinity, duration: 0.6 }}
          >
            <ArrowUp size={14} />
          </motion.span>
          Back to top
        </motion.button>

        {/* Credit */}
        <motion.p
          variants={fadeInUp}
          className="flex items-center gap-1 text-sm text-text-secondary"
        >
          Built with <Heart size={14} className="text-accent-secondary" /> using
          Next.js, Three.js & a lot of coffee.
        </motion.p>
      </motion.div>
    </footer>
  );
}
