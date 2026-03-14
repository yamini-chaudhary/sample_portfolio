"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionWrapper from "@/components/layout/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import BlogCard from "@/components/ui/BlogCard";
import { blogPosts } from "@/data/blog-posts";
import { staggerContainerDramatic } from "@/lib/animations";

export default function BlogSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });
  const gridY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <SectionWrapper id="blog" className="bg-bg-tertiary">
      <SectionHeading
        title="Blog"
        subtitle="Thoughts, tutorials & things I've learned"
      />

      <motion.div
        ref={gridRef}
        variants={staggerContainerDramatic}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        style={{ y: gridY }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {blogPosts.map((post, i) => (
          <BlogCard key={post.id} post={post} index={i} featured={i === 0} />
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
