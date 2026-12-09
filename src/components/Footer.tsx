import { portfolioConfig } from "@/config/portfolio";

const hoverMap = {
  primary: "hover:text-primary",
  secondary: "hover:text-secondary",
  tertiary: "hover:text-tertiary",
};

export default function Footer() {
  const { brand, socials } = portfolioConfig;

  return (
    <footer className="border-t border-on-surface/10 bg-surface-container-low/65 backdrop-blur-xl liquid-glass">
      <div className="max-w-6xl mx-auto px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <p className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
          © {brand.copyrightYear} {brand.fullName} • {brand.location}
        </p>
        <div className="flex items-center gap-gutter-lg">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className={`font-mono text-mono-sm text-on-surface-variant ${
                hoverMap[social.hoverColor]
              } transition-colors duration-state-change ease-state-change`}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
