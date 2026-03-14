"use client";

import { motion } from "framer-motion";
import type { BlogPost } from "@/data/blog-posts";
import { fadeInScale } from "@/lib/animations";

interface BlogCardProps {
  post: BlogPost;
  index: number;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  return (
    <motion.div
      variants={fadeInScale}
      className={`glass gradient-border group block overflow-hidden rounded-xl ${
        featured ? "sm:col-span-2 lg:col-span-2" : ""
      }`}
    >
      {/* Gradient cover */}
      <div
        className="h-36 transition-all duration-500"
        style={{
          background: post.gradient,
          backgroundSize: "200% 200%",
        }}
      />

      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs text-text-secondary">
          <span>{post.date}</span>
          <span className="text-accent-primary">&#183;</span>
          <span>{post.readTime} min read</span>
        </div>
        <h3 className="mb-2 text-lg font-semibold leading-snug text-text-primary">
          {post.title}
        </h3>
        <p className="mb-4 text-sm leading-relaxed text-text-secondary line-clamp-2">
          {post.excerpt}
        </p>
        <div className="mb-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="flex items-center gap-1.5 rounded-full bg-accent-primary/10 px-2.5 py-0.5 text-xs font-medium text-accent-primary"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-primary/60" />
              {tag}
            </span>
          ))}
        </div>
        <a
          href={post.href}
          className="inline-block text-sm font-semibold text-accent-primary"
        >
          Read more &rarr;
        </a>
      </div>
    </motion.div>
  );
}
