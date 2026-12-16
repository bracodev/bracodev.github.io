export interface BrandServiceOffering {
  name: string;
  description: string;
  path: string;
}

export interface BrandIdentity {
  nodeId: string;
  name: string;
  alternateNames: string[];
  tagline: {
    es: string;
    en: string;
  };
  domain: string;
  contactEmail: string;
  engineeringEmail: string;
  location: {
    city: string;
    region: string;
    country: string;
  };
  priceRange: string;
  logoPath: string;
  logoDimensions: {
    width: number;
    height: number;
  };
  heroImagePath: string;
  socialProfiles: string[];
  skills: string[];
  services: BrandServiceOffering[];
}

export function createBrandIdentity(baseUrl: string): BrandIdentity {
  const normalizedUrl = baseUrl.replace(/\/$/, "");

  return {
    nodeId: `${normalizedUrl}/#brand`,
    name: "BRACODEV",
    alternateNames: ["BDEV", "bracodev"],
    tagline: {
      es: "Arquitectura de software, bases de datos, DevOps e ingeniería con agentes de IA",
      en: "Software & database architecture, DevOps engineering, and AI agent workflows",
    },
    domain: normalizedUrl,
    contactEmail: "hi@braco.dev",
    engineeringEmail: "dev@braco.dev",
    location: {
      city: "Maracaibo",
      region: "Zulia",
      country: "VE",
    },
    priceRange: "$$$",
    logoPath: `${normalizedUrl}/logo-square.webp`,
    logoDimensions: {
      width: 512,
      height: 512,
    },
    heroImagePath: `${normalizedUrl}/hero.webp`,
    socialProfiles: [
      "https://github.com/bracodev",
      "https://github.com/bracodev-ia",
      "https://www.linkedin.com/in/bracodev",
    ],
    skills: [
      "Software Architecture",
      "Database Architecture",
      "Full-Stack Web Development",
      "DevOps & Cloud Engineering",
      "Systems Analysis & Design",
      "Systems Auditing",
      "AI Agents & Workflow Automation",
      "PHP",
      "Laravel",
      "Node.js",
      "TypeScript",
      "Vue.js",
      "Quasar Framework",
      "Angular",
      "Astro",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Docker",
      "Linux",
      "OpenCode",
      "Ollama",
    ],
    services: [
      {
        name: "Software & Database Architecture",
        description:
          "Scalable SOLID/DDD system design, high-volume relational and NoSQL database modeling, query optimization, and legacy refactoring.",
        path: "/es",
      },
      {
        name: "Full-Stack Application Development",
        description:
          "End-to-end web platforms, REST APIs, and reactive interfaces built with Laravel, Node.js, Vue 3, Angular, and Astro.",
        path: "/es/portfolio",
      },
      {
        name: "DevOps, Cloud Infrastructure & Systems Auditing",
        description:
          "AWS architecture, Docker orchestration, CI/CD pipelines, Linux server hardening, observability, and technical security/performance audits.",
        path: "/es",
      },
      {
        name: "AI Integration & Developer Tooling",
        description:
          "Custom AI agent workflows, MCP integrations, OpenCode plugins/skills, and automated engineering pipelines.",
        path: "/es/open-source",
      },
    ],
  };
}
