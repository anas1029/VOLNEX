import { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  centered?: boolean;
}

export default function SectionHeader({
  title,
  subtitle,
  children,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? "text-center" : ""}`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight gradient-text mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
      {children}
      <div
        className={`mt-6 h-[2px] w-16 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan ${
          centered ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
