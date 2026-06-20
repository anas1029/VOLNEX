"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ServiceCardProps {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
  delay?: number;
}

export default function ServiceCard({
  href,
  icon,
  title,
  description,
  delay = 0,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      <Link
        href={href}
        className="group block glass-card gradient-border p-6 md:p-8 h-full"
        id={`service-card-${title.toLowerCase().replace(/\s+/g, "-")}`}
      >
        <div className="flex flex-col gap-4">
          <div className="w-12 h-12 rounded-xl bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center text-accent-violet group-hover:bg-accent-violet/20 group-hover:scale-110 transition-all duration-300">
            {icon}
          </div>
          <h3 className="text-lg md:text-xl font-semibold text-text-primary group-hover:text-accent-violet-light transition-colors">
            {title}
          </h3>
          <p className="text-text-secondary text-sm leading-relaxed">
            {description}
          </p>
          <span className="inline-flex items-center gap-2 text-sm text-accent-violet group-hover:gap-3 transition-all duration-300">
            Learn more
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
