export type AccentColor =
  "primary" | "secondary" | "tertiary" | "success" | "warning" | "on-surface";

export interface ProjectItem {
  id: string;
  title: string;
  metric: string;
  metricColor: AccentColor;
  stackLabel: string;
  description: string;
  categories: string[];
  liveUrl: string;
  sourceUrl: string;
}

export interface StackGroup {
  title: string;
  tag: string;
  tagColor: AccentColor;
  items: string[];
}

export interface CoreSkill {
  name: string;
  icon: string;
  color: AccentColor;
}

export interface ServiceItem {
  title: string;
  description: string;
  accentColor: "primary" | "secondary";
  defaultScopeValue: string;
}

export interface PortfolioConfig {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    initials: string;
    handle: string;
    fullName: string;
    role: string;
    email: string;
    location: string;
    age: number;
    availabilityText: string;
    copyrightYear: number;
  };
  navLinks: { label: string; href: string }[];
  hero: {
    headline: string;
    bioBeforeName: string;
    bioAfterName: string;
    primaryCtaText: string;
    primaryCtaHref: string;
    terminalFile: string;
    terminalEncoding: string;
    terminalConfig: {
      frontend: string[];
      backend: string[];
      database: string;
      env: string[];
      vcs: string;
    };
  };
  projectsSection: {
    title: string;
    subtitle: string;
    filters: { label: string; value: string }[];
    items: ProjectItem[];
  };
  stackSection: {
    title: string;
    subtitle: string;
    groups: StackGroup[];
    coreSkillsTitle: string;
    coreSkillsTag: string;
    coreSkills: CoreSkill[];
  };
  servicesSection: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  contactSection: {
    title: string;
    scopes: string[];
    namePlaceholder: string;
    emailPlaceholder: string;
    messagePlaceholder: string;
    submitButtonText: string;
    successMessage: string;
  };
  socials: {
    label: string;
    href: string;
    hoverColor: "primary" | "secondary" | "tertiary";
  }[];
}

export const portfolioConfig: PortfolioConfig = {
  meta: {
    title: "Parsa Taheri — MERN Stack Developer",
    description:
      "Full-stack developer specializing in TypeScript, React.js, Next.js, Tailwind CSS, Express.js, Node.js, and MongoDB.",
  },
  brand: {
    initials: "PT",
    handle: "~/parsa.dev",
    fullName: "Parsa Taheri",
    role: "MERN + TypeScript Engineer",
    email: "taheriparsa719@gmail.com",
    location: "Tehran, Iran",
    age: 21,
    availabilityText: "Open for roles & freelance",
    copyrightYear: 2026,
  },
  navLinks: [
    { label: "Projects", href: "#projects" },
    { label: "Stack", href: "#stack" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    headline: "Building resilient MERN systems.",
    bioBeforeName: "I'm ",
    bioAfterName:
      ", a full-stack developer specializing in TypeScript, React.js, Next.js, Tailwind CSS, Express.js, Node.js, and MongoDB—shipping fast, containerized web products from a Linux & Neovim setup.",
    primaryCtaText: "Explore case studies",
    primaryCtaHref: "#projects",
    terminalFile: "nvim ~/parsa/stack.ts",
    terminalEncoding: "TS • UTF-8",
    terminalConfig: {
      frontend: ["React", "Next.js", "TS", "Tailwind"],
      backend: ["Node.js", "Express.js"],
      database: "MongoDB / Postgresql",
      env: ["Linux", "Neovim", "Docker"],
      vcs: "Git",
    },
  },
  projectsSection: {
    title: "Featured MERN case studies",
    subtitle:
      "Production-minded full-stack applications focused on clean API contracts, MongoDB indexing, and containerized deployment.",
    filters: [
      { label: "All", value: "all" },
      { label: "Next.js", value: "nextjs" },
      { label: "Express & Docker", value: "backend" },
    ],
    items: [
      // {
      //   id: "pulsequeue",
      //   title: "PulseQueue",
      //   metric: "42ms p95",
      //   metricColor: "success",
      //   stackLabel: "Next.js • TypeScript • Tailwind • Express • MongoDB",
      //   description:
      //     "Distributed webhook delivery engine and background job monitor featuring exponential backoff retries and role-based team workspaces.",
      //   categories: ["nextjs", "backend"],
      //   liveUrl: "#contact",
      //   sourceUrl: "https://github.com",
      // },
      // {
      //   id: "kavir-commerce",
      //   title: "Kavir Commerce",
      //   metric: "99.94% uptime",
      //   metricColor: "tertiary",
      //   stackLabel: "React.js • TypeScript • Tailwind • Node.js • MongoDB",
      //   description:
      //     "Multi-vendor storefront and inventory API built with compound MongoDB aggregation pipelines, JWT refresh rotation, and automated Docker builds.",
      //   categories: ["backend"],
      //   liveUrl: "#contact",
      //   sourceUrl: "https://github.com",
      // },
      {
        id: "todo-app",
        title: "Todo App",
        metric: "1.2k+ syncs",
        metricColor: "primary",
        stackLabel: "React.js • Tailwind • Linux",
        description:
          "Modern webApp for managing todo's fully functional and powered by reactjs",
        categories: ["ReactJs"],
        liveUrl: "#contact",
        sourceUrl: "https://github.com/parsa-taheri-stack/simple-todo-app",
      },
    ],
  },
  stackSection: {
    title: "Engineering stack",
    subtitle:
      "Tools I reach for daily across frontend, backend, and Linux environments.",
    groups: [
      {
        title: "Frontend & UI",
        tag: "Client & SSR",
        tagColor: "primary",
        items: [
          "React.js",
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Redux Toolkit",
        ],
      },
      {
        title: "Backend & Data",
        tag: "APIs & Storage",
        tagColor: "secondary",
        items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST & JWT"],
      },
      {
        title: "DevOps & Workflow",
        tag: "Terminal First",
        tagColor: "tertiary",
        items: ["Linux", "Neovim", "Docker", "Git & GitHub", "Nginx"],
      },
    ],
    coreSkillsTitle: "Core skills",
    coreSkillsTag: "Daily toolkit",
    coreSkills: [
      { name: "React.js", icon: "code", color: "secondary" },
      { name: "Next.js", icon: "bolt", color: "on-surface" },
      { name: "TypeScript", icon: "data_object", color: "secondary" },
      { name: "Tailwind CSS", icon: "palette", color: "tertiary" },
      { name: "Node.js", icon: "dns", color: "success" },
      { name: "Express.js", icon: "api", color: "primary" },
      { name: "MongoDB", icon: "database", color: "success" },
      { name: "Linux", icon: "terminal", color: "warning" },
      { name: "Neovim", icon: "edit_note", color: "tertiary" },
      { name: "Docker", icon: "deployed_code", color: "secondary" },
      { name: "Git", icon: "commit", color: "warning" },
      { name: "REST & JWT", icon: "shield", color: "primary" },
    ],
  },
  servicesSection: {
    title: "How I can help",
    subtitle:
      "Available for full-time engineering teams and scoped freelance builds.",
    items: [
      {
        title: "Full-stack MVP Sprint",
        description:
          "End-to-end Next.js, Express.js, and MongoDB product delivery with Dockerized deployment in 2–4 weeks.",
        accentColor: "primary",
        defaultScopeValue: "Freelance MVP build",
      },
      {
        title: "API & Performance Audit",
        description:
          "MongoDB schema indexing, Express middleware profiling, and React bundle optimization.",
        accentColor: "secondary",
        defaultScopeValue: "API & MongoDB optimization",
      },
    ],
  },
  contactSection: {
    title: "Start a conversation",
    scopes: [
      "Full-time MERN / Next.js role",
      "Freelance MVP build",
      "API & MongoDB optimization",
      "Open-source collaboration",
    ],
    namePlaceholder: "e.g. Sara Mohammadi",
    emailPlaceholder: "you@company.com",
    messagePlaceholder: "Share a quick overview, timeline, or stack...",
    submitButtonText: "Send inquiry",
    successMessage: "Message queued — thanks for reaching out.",
  },
  socials: [
    { label: "GitHub", href: "https://github.com", hoverColor: "primary" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      hoverColor: "secondary",
    },
    { label: "X / Twitter", href: "https://x.com", hoverColor: "tertiary" },
  ],
};
