"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { brand, navLinks } = portfolioConfig;

  return (
    <header className="sticky top-0 z-30 bg-surface/70 backdrop-blur-xl border-b border-on-surface/10 liquid-glass">
      <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <span className="w-8 h-8 rounded bg-primary-container text-on-primary-container border border-primary inline-flex items-center justify-center font-mono text-mono-sm font-bold">
            {brand.initials}
          </span>
          <span className="font-mono text-mono-md text-on-surface font-bold">
            {brand.handle}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Start a project</span>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low/70 backdrop-blur-md text-on-surface border border-outline-variant hover:border-outline"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-on-surface/10 bg-surface-container-low/80 backdrop-blur-xl px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 font-label text-label-lg text-on-surface hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 font-label text-label-lg text-primary"
          >
            Start a project
          </a>
        </nav>
      )}
    </header>
  );
}
