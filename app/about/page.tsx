import type { Metadata } from "next";
import Image from "next/image";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Anas Rzgar — a 20-year-old IT graduate from Kurdistan specializing in bot development, prompt engineering, and Discord management.",
};

const skills = [
  { name: "Bot Developer", icon: "🤖" },
  { name: "Prompt Engineering", icon: "✨" },
  { name: "Discord Manager", icon: "🎮" },
  { name: "Live Manager (OBS Studio)", icon: "🎥" },
  { name: "Adobe Photoshop", icon: "🎨" },
];

const languages = [
  { name: "English", level: "Fluent" },
  { name: "Kurdish", level: "Native" },
  { name: "Arabic", level: "Fluent" },
];

export default function AboutPage() {
  return (
    <div className="py-16 md:py-24">
      <div className="container-main">
        {/* ====== PROFILE SECTION ====== */}
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 mb-20 md:mb-28">
            {/* Profile Image */}
            <div className="relative shrink-0">
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden border-2 border-glass-border relative">
                <Image
                  src="/images/profile.jpg"
                  alt="Anas Rzgar – VOLNEX"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 192px, 224px"
                />
              </div>
              {/* Decorative glow */}
              <div className="absolute -inset-3 rounded-2xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 blur-xl -z-10" />
            </div>

            {/* Info */}
            <div className="text-center lg:text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3">
                <span className="gradient-text">Anas Rzgar</span>
              </h1>
              <p className="text-text-secondary text-lg mb-6">
                Bot Developer &bull; Discord Manager &bull; Digital Creator
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Age", value: "20" },
                  { label: "Location", value: "Kurdistan" },
                  { label: "Education", value: "IT College" },
                  { label: "Focus", value: "Bot Dev" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card px-4 py-3 text-center"
                    id={`about-info-${item.label.toLowerCase()}`}
                  >
                    <p className="text-text-muted text-xs uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="text-text-primary font-semibold text-sm">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* ====== SKILLS SECTION ====== */}
        <AnimatedSection>
          <SectionHeader
            title="Skills"
            subtitle="Technologies and areas of expertise I work with."
          />
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-20 md:mb-28">
          {skills.map((skill, index) => (
            <AnimatedSection key={skill.name} delay={index * 0.08} className="h-full">
              <div
                className="glass-card p-5 text-center group hover:border-accent-violet/30 transition-all duration-300 h-full flex flex-col justify-center items-center"
                id={`skill-${skill.name.toLowerCase().replace(/[\s()]/g, "-")}`}
              >
                <span className="text-2xl mb-3 block group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </span>
                <p className="text-text-primary text-sm font-medium">
                  {skill.name}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* ====== LANGUAGES SECTION ====== */}
        <AnimatedSection>
          <SectionHeader
            title="Languages"
            subtitle="Languages I speak and communicate in."
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {languages.map((lang, index) => (
            <AnimatedSection key={lang.name} delay={index * 0.1}>
              <div
                className="glass-card p-6 text-center group hover:border-accent-cyan/30 transition-all duration-300"
                id={`language-${lang.name.toLowerCase()}`}
              >
                <p className="text-text-primary font-semibold text-base mb-1">
                  {lang.name}
                </p>
                <p className="text-text-muted text-xs uppercase tracking-wider">
                  {lang.level}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
