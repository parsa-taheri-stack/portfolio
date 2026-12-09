import { AccentColor, portfolioConfig } from "@/config/portfolio";

const colorMap: Record<AccentColor, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
  success: "text-success",
  warning: "text-warning",
  "on-surface": "text-on-surface",
};

export default function Stack() {
  const { stackSection } = portfolioConfig;

  return (
    <section
      id="stack"
      className="max-w-6xl mx-auto px-page-margin py-section border-t border-outline-variant"
    >
      <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
          {stackSection.title}
        </h2>
        <p className="font-body text-body-md text-on-surface-variant">
          {stackSection.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {stackSection.groups.map((group) => (
          <div
            key={group.title}
            className="h-full p-gutter-lg rounded-md bg-surface-container-low/60 backdrop-blur-xl border border-success/40 ring-1 ring-inset ring-on-surface/10 flex flex-col gap-gutter-md liquid-glass"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-md text-on-surface">
                {group.title}
              </h3>
              <span className={`font-mono text-mono-sm ${colorMap[group.tagColor]}`}>
                {group.tag}
              </span>
            </div>
            <div className="flex flex-wrap gap-gutter-sm">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 rounded bg-surface-container/70 backdrop-blur-md border border-on-surface/10 text-on-surface font-mono text-mono-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Core Skills List with Icons */}
      <div className="mt-gutter-lg p-gutter-lg rounded-md bg-surface-container-low/60 backdrop-blur-xl border border-success/40 ring-1 ring-inset ring-on-surface/10 flex flex-col gap-gutter-md liquid-glass">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h3 className="font-headline text-title-md text-on-surface">
            {stackSection.coreSkillsTitle}
          </h3>
          <span className="font-mono text-mono-sm text-success">
            {stackSection.coreSkillsTag}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-gutter-sm">
          {stackSection.coreSkills.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-gutter-sm px-3 py-2.5 rounded bg-surface-container/65 backdrop-blur-md border border-on-surface/10"
            >
              <span
                className={`material-symbols-outlined text-title-md ${colorMap[skill.color]}`}
                aria-hidden="true"
              >
                {skill.icon}
              </span>
              <span className="font-mono text-mono-sm text-on-surface">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
