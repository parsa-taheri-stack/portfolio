"use client";

import { useState } from "react";
import { portfolioConfig } from "@/config/portfolio";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { brand, hero } = portfolioConfig;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(brand.email);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const renderStringArray = (items: string[], colorClass: string) =>
    items.map((item, idx) => (
      <span key={item}>
        <span className={colorClass}>&quot;{item}&quot;</span>
        {idx < items.length - 1 ? ", " : ""}
      </span>
    ));

  return (
    <section className="max-w-6xl mx-auto px-page-margin py-section">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        {/* Left Column: Intro & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-surface-container-low/65 backdrop-blur-md text-success border border-success/50 ring-1 ring-inset ring-on-surface/10 font-mono text-mono-sm liquid-glass">
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                check_circle
              </span>
              <span>{brand.availabilityText}</span>
            </span>

            <span className="inline-flex items-center gap-gutter-xs px-3 py-1.5 rounded-full bg-surface-container-low/65 backdrop-blur-md text-on-surface-variant border border-outline-variant ring-1 ring-inset ring-on-surface/10 font-mono text-mono-sm liquid-glass">
              <span
                className="material-symbols-outlined text-body-sm text-secondary"
                aria-hidden="true"
              >
                location_on
              </span>
              <span>
                {brand.location} • Age {brand.age}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              {hero.headline}
            </h1>

            <p className="font-body text-body-lg text-on-surface/90 max-w-prose text-pretty">
              {hero.bioBeforeName}
              <strong className="text-on-surface font-semibold">{brand.fullName}</strong>
              {hero.bioAfterName}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={hero.primaryCtaHref}
              className="apple-liquid-glass inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full backdrop-blur-2xl backdrop-saturate-150 border border-on-surface/30 text-on-surface font-label text-label-lg transition-all duration-state-change ease-state-change hover:border-on-surface/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{hero.primaryCtaText}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-surface-container/70 backdrop-blur-md text-on-surface border border-success/40 ring-1 ring-inset ring-on-surface/10 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-high/80 hover:border-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-success liquid-glass"
            >
              <span
                className="material-symbols-outlined text-title-md text-success"
                aria-hidden="true"
              >
                {copied ? "check" : "content_copy"}
              </span>
              <span>{copied ? "Email copied" : "Copy email"}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Catppuccin Neovim Config */}
        <div className="lg:col-span-5">
          <div className="rounded-md bg-surface-container-lowest/75 backdrop-blur-xl border border-success/50 ring-1 ring-inset ring-on-surface/10 overflow-hidden liquid-glass">
            {/* Window Chrome */}
            <div className="px-gutter-md py-3 bg-surface-container-low/75 border-b border-success/30 flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="w-3 h-3 rounded-full bg-error inline-block" />
                <span className="w-3 h-3 rounded-full bg-warning inline-block" />
                <span className="w-3 h-3 rounded-full bg-success inline-block" />
              </div>
              <span className="font-mono text-mono-sm text-on-surface-variant">
                {hero.terminalFile}
              </span>
              <span className="font-mono text-mono-sm text-success">
                {hero.terminalEncoding}
              </span>
            </div>

            {/* Profile Header inside Terminal */}
            <div className="px-gutter-lg py-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-md">
              <span className="font-headline text-title-md text-on-surface">
                {brand.fullName}
              </span>
              <span className="font-mono text-mono-sm text-primary">{brand.role}</span>
            </div>

            {/* Code Block */}
            <div className="p-gutter-lg font-mono text-mono-sm leading-relaxed overflow-x-auto">
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">01</span>
                <span>
                  <span className="text-primary">const</span>{" "}
                  <span className="text-secondary">developer</span> = {"{"}
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">02</span>
                <span className="pl-4">
                  <span className="text-tertiary">frontend</span>: [
                  {renderStringArray(hero.terminalConfig.frontend, "text-success")}],
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">03</span>
                <span className="pl-4">
                  <span className="text-tertiary">backend</span>: [
                  {renderStringArray(hero.terminalConfig.backend, "text-success")}],
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">04</span>
                <span className="pl-4">
                  <span className="text-tertiary">database</span>:{" "}
                  <span className="text-success">&quot;{hero.terminalConfig.database}&quot;</span>,
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">05</span>
                <span className="pl-4">
                  <span className="text-tertiary">env</span>: [
                  {renderStringArray(hero.terminalConfig.env, "text-warning")}],
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">06</span>
                <span className="pl-4">
                  <span className="text-tertiary">vcs</span>:{" "}
                  <span className="text-success">&quot;{hero.terminalConfig.vcs}&quot;</span>
                </span>
              </div>
              <div className="flex gap-gutter-md">
                <span className="text-on-surface-variant select-none tabular-nums">07</span>
                <span>{"};"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
