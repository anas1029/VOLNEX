"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ProjectCardProps {
  title?: string;
  description?: string;
  image?: string;
  delay?: number;
}

export default function ProjectCard({ title, description, image, delay = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.4, 0.25, 1] }}
      className="group glass-card overflow-hidden"
      id={title ? `project-card-${title.toLowerCase().replace(/\s+/g, "-")}` : undefined}
    >
      {image ? (
        <>
          {/* Image */}
          <div className="relative w-full aspect-[16/10] overflow-hidden">
            <Image
              src={image}
              alt={title || "Project screenshot"}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {/* Subtle gradient overlay at bottom for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Info */}
          <div className="p-5">
            {title && (
              <h4 className="text-sm font-semibold text-text-primary mb-1 group-hover:text-accent-violet-light transition-colors">
                {title}
              </h4>
            )}
            {description && (
              <p className="text-text-muted text-xs leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </>
      ) : (
        /* Placeholder (no image) */
        <div className="p-6 flex flex-col items-center justify-center min-h-[220px] text-center border-dashed border border-glass-border rounded-xl">
          <div className="w-14 h-14 rounded-xl bg-glass-bg border border-glass-border flex items-center justify-center mb-4 group-hover:border-accent-violet/30 transition-colors">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              className="text-text-muted group-hover:text-accent-violet transition-colors"
            >
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
              <path
                d="M12 8V16M8 12H16"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {title && (
            <h4 className="text-sm font-medium text-text-secondary mb-1">{title}</h4>
          )}

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-glass-bg border border-glass-border text-xs text-text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-violet/50" />
            Coming Soon
          </span>
        </div>
      )}
    </motion.div>
  );
}
