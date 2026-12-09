"use client";

import { useState } from "react";
import { AccentColor, portfolioConfig } from "@/config/portfolio";

const metricColorMap: Record<AccentColor, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  success: "text-success",
  warning: "text-warning",
  "on-surface": "text-on-surface",
};

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const { projectsSection } = portfolioConfig;

  const filteredProjects =
    selectedFilter === "all"
      ? projectsSection.items
      : projectsSection.items.filter((project) =>
          project.categories.includes(selectedFilter)
        );

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-page-margin py-section border-t border-outline-variant"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            {projectsSection.title}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            {projectsSection.subtitle}
          </p>
        </div>

        {/* Filter Chips */}
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectsSection.filters.map((filter) => {
            const isActive = selectedFilter === filter.value;
            const count =
              filter.value === "all"
                ? ` (${projectsSection.items.length})`
                : "";

            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedFilter(filter.value)}
                className={
                  isActive
                    ? "inline-flex items-center px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container border border-primary font-mono text-mono-sm transition-colors duration-state-change ease-state-change"
                    : "inline-flex items-center px-3 py-1.5 rounded-full bg-surface-container/65 backdrop-blur-md text-on-surface border border-outline-variant ring-1 ring-inset ring-on-surface/10 font-mono text-mono-sm transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary"
                }
              >
                <span>
                  {filter.label}
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-surface-container-low/60 backdrop-blur-xl border border-success/40 ring-1 ring-inset ring-on-surface/10 transition-colors duration-state-change ease-state-change hover:bg-surface-container-low/75 hover:border-success liquid-glass"
          >
            <div className="flex flex-col gap-gutter-md">
              <header className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {project.title}
                  </h3>
                  <span
                    className={`font-mono text-mono-sm tabular-nums ${
                      metricColorMap[project.metricColor]
                    }`}
                  >
                    {project.metric}
                  </span>
                </div>
                <p className="font-mono text-mono-sm text-secondary">
                  {project.stackLabel}
                </p>
              </header>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {project.description}
              </p>
            </div>

            <footer className="flex items-center gap-gutter-sm pt-gutter-sm border-t border-on-surface/10">
              <a
                href={project.liveUrl}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-on-primary-container"
              >
                <span>Live demo</span>
              </a>
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container/70 backdrop-blur-md text-on-surface border border-on-surface/10 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-high/80"
              >
                <span>Source</span>
              </a>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
