"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

type NavLink = {
  href: string;
  label: string;
  badge?: {
    text: string;
    type: "warning" | "success";
  };
};

const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/bot-development", label: "Bot Development", badge: { text: "🚧 In Progress", type: "warning" } },
  { href: "/discord-management", label: "Discord Management", badge: { text: "✅ Available", type: "success" } },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 ${
        mobileOpen
          ? "bg-bg-primary border-b border-glass-border"
          : scrolled
          ? "bg-bg-primary/80 backdrop-blur-xl border-b border-glass-border shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav className="w-full px-6 md:px-12 lg:px-16 flex items-center justify-between h-16 md:h-18">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center hover:opacity-80 transition-opacity"
          id="nav-logo"
        >
          <img 
            src="/images/logo-transparent.png" 
            alt="VOLNEX Logo" 
            className="h-6 md:h-8 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? "text-text-primary bg-glass-bg border border-glass-border"
                    : "text-text-secondary hover:text-text-primary hover:bg-glass-bg"
                }`}
                id={`nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
              >
                <span>{link.label}</span>
                {link.badge && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded border whitespace-nowrap ${
                      link.badge.type === "warning"
                        ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10 shadow-[0_0_8px_rgba(250,204,21,0.2)]"
                        : "text-green-400 border-green-400/30 bg-green-400/10 shadow-[0_0_8px_rgba(74,222,128,0.2)]"
                    }`}
                  >
                    {link.badge.text}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-glass-bg transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          id="mobile-menu-toggle"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span
              className={`block h-[2px] bg-text-primary rounded transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-[5px]" : ""
              }`}
            />
            <span
              className={`block h-[2px] bg-text-primary rounded transition-all duration-300 ${
                mobileOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] bg-text-primary rounded transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-[5px]" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-bg-primary transition-all duration-300 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        id="mobile-menu"
      >
        <nav className="w-full px-6 md:px-12 lg:px-16 pt-8">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link, index) => (
              <li
                key={link.href}
                className="transition-all duration-300"
                style={{
                  transitionDelay: mobileOpen ? `${index * 50}ms` : "0ms",
                  opacity: mobileOpen ? 1 : 0,
                  transform: mobileOpen ? "translateX(0)" : "translateX(-20px)",
                }}
              >
                <Link
                  href={link.href}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    pathname === link.href
                      ? "text-text-primary bg-glass-bg border border-glass-border"
                      : "text-text-secondary hover:text-text-primary hover:bg-glass-bg"
                  }`}
                  id={`mobile-nav-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded border whitespace-nowrap ${
                        link.badge.type === "warning"
                          ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10 shadow-[0_0_8px_rgba(250,204,21,0.2)]"
                          : "text-green-400 border-green-400/30 bg-green-400/10 shadow-[0_0_8px_rgba(74,222,128,0.2)]"
                      }`}
                    >
                      {link.badge.text}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
