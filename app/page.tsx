"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/Button";
import ServiceCard from "@/components/ServiceCard";
import AnimatedSection from "@/components/AnimatedSection";

/* ====== SVG Icons ====== */
const BotIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7V11" />
    <line x1="8" y1="16" x2="8" y2="16" />
    <line x1="16" y1="16" x2="16" y2="16" />
    <circle cx="8" cy="16" r="1" fill="currentColor" />
    <circle cx="16" cy="16" r="1" fill="currentColor" />
  </svg>
);

const ServerIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="8" rx="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <circle cx="6" cy="6" r="1" fill="currentColor" />
    <circle cx="6" cy="18" r="1" fill="currentColor" />
    <line x1="10" y1="6" x2="18" y2="6" />
    <line x1="10" y1="18" x2="18" y2="18" />
  </svg>
);

export default function Home() {
  return (
    <>
      {/* ====== HERO SECTION ====== */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden" id="hero">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero-bg.jpg"
            alt=""
            fill
            className="object-cover object-center"
            quality={80}
            preload
          />
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-bg-primary/70 via-bg-primary/80 to-bg-primary" />
          {/* Accent gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 via-transparent to-accent-cyan/5" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-main text-center py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glass-bg border border-glass-border text-xs text-text-secondary mb-6">
              <span className="w-2 h-2 rounded-full bg-accent-violet animate-pulse" />
              Bot Developer &bull; Discord Manager &bull; Digital Creator
            </span>
          </motion.div>

          <motion.h1
            className="flex justify-center mb-6"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <img 
              src="/images/logo-transparent.png" 
              alt="VOLNEX" 
              className="w-auto h-16 sm:h-20 md:h-24 lg:h-32 object-contain filter drop-shadow-2xl"
            />
          </motion.h1>

          <motion.p
            className="text-text-secondary text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            Building powerful bots and managing thriving Discord communities.
            Turning ideas into seamless digital experiences.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.4, 0.25, 1] }}
          >
            <Button href="/bot-development" variant="primary" size="lg" id="hero-cta-work">
              View My Work
            </Button>
            <Button
              href="https://discord.gg/xjWMXdfwZn"
              variant="secondary"
              size="lg"
              external
              id="hero-cta-discord"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              Join Discord
            </Button>
          </motion.div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg-primary to-transparent" />
      </section>

      {/* ====== SERVICES PREVIEW ====== */}
      <section className="py-20 md:py-28" id="services-preview">
        <div className="container-main">
          <AnimatedSection>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight gradient-text mb-4">
                What I Do
              </h2>
              <p className="text-text-secondary text-base md:text-lg max-w-2xl mx-auto">
                Specialized in building custom bots and managing professional Discord communities.
              </p>
              <div className="mt-6 h-[2px] w-16 rounded-full bg-gradient-to-r from-accent-violet to-accent-cyan mx-auto" />
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <ServiceCard
              href="/bot-development"
              icon={<BotIcon />}
              title="Bot Development"
              description="Custom bots for Discord, Telegram, and X. From automation and moderation to AI integrations — built for performance and reliability."
              delay={0}
            />
            <ServiceCard
              href="/discord-management"
              icon={<ServerIcon />}
              title="Discord Management"
              description="Complete server setup, community management, role configuration, and optimization to build and grow thriving communities."
              delay={0.1}
            />
          </div>
        </div>
      </section>

      {/* ====== QUICK ABOUT ====== */}
      <section className="py-16 md:py-20" id="quick-about">
        <div className="container-main">
          <AnimatedSection>
            <div className="glass-card gradient-border p-8 md:p-12 max-w-3xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
                Hi, I&apos;m <span className="gradient-text">Anas Rzgar</span>
              </h2>
              <p className="text-text-secondary leading-relaxed mb-6 max-w-lg mx-auto">
                A 20-year-old IT graduate from Kurdistan, passionate about building digital tools
                and communities. Specializing in bot development and Discord management.
              </p>
              <Button href="/about" variant="outline" id="quick-about-cta">
                More About Me
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
