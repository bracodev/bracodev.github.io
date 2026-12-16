export type SupportedBrandLocale = "es" | "en";

export interface BrandServiceOffering {
  name: string;
  description: string;
  path: string;
}

export interface BrandIdentity {
  nodeId: string;
  name: string;
  alternateNames: string[];
  foundingDate: string;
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
  ogImagePath: string;
  socialProfiles: string[];
  skills: string[];
  services: BrandServiceOffering[];
}

export function createBrandIdentity(
  baseUrl: string,
  locale: SupportedBrandLocale = "es",
): BrandIdentity {
  const normalizedUrl = baseUrl.replace(/\/$/, "");
  const isEn = locale === "en";

  return {
    nodeId: `${normalizedUrl}/#brand`,
    name: "BRACODEV",
    alternateNames: ["BDEV", "bracodev", "BRACODEV IA"],
    foundingDate: "2010",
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
    ogImagePath: `${normalizedUrl}/og-image.webp`,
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
    services: isEn
      ? [
          {
            name: "Full-Stack Web Development & SaaS Platforms",
            description:
              "Design and development of scalable web applications, SaaS platforms, REST APIs, and reactive interfaces built with Laravel, Node.js, Vue 3, Angular, and Astro.",
            path: "/en",
          },
          {
            name: "Cloud Architecture & DevOps Automation",
            description:
              "Implementation, migration, and management of cloud infrastructure on AWS, Linux servers, Docker orchestration, and CI/CD pipelines.",
            path: "/en",
          },
          {
            name: "Artificial Intelligence & Agents Integration",
            description:
              "Custom AI agent workflows, MCP integrations, OpenCode plugins/skills, and automated enterprise LLM pipelines.",
            path: "/en/open-source",
          },
          {
            name: "Software, Database & Performance Auditing",
            description:
              "SOLID/DDD architecture design, high-volume SQL/NoSQL modeling (MySQL, PostgreSQL, MongoDB, Redis), query optimization, and server security hardening.",
            path: "/en",
          },
          {
            name: "Software Architecture Consulting",
            description:
              "Strategic technical advisory for startups and enterprises on microservices architecture, code quality standards, and digital product scalability.",
            path: "/en",
          },
          {
            name: "Process Automation & Developer Tooling",
            description:
              "Creation of CLI tools, static code auditors, editor extensions, integration bots, and automated workflows via webhooks and APIs.",
            path: "/en/open-source",
          },
        ]
      : [
          {
            name: "Desarrollo Web Full-Stack y Plataformas SaaS",
            description:
              "Diseño y desarrollo de aplicaciones web escalables, plataformas SaaS, APIs REST e interfaces reactivas a medida con Laravel, Node.js, Vue 3, Angular y Astro.",
            path: "/es",
          },
          {
            name: "Arquitectura Cloud y Automatización DevOps",
            description:
              "Implementación, migración y gestión de infraestructura en la nube con AWS, servidores Linux, orquestación Docker y pipelines CI/CD.",
            path: "/es",
          },
          {
            name: "Integración de Inteligencia Artificial y Agentes",
            description:
              "Desarrollo de flujos automatizados con agentes de IA, integraciones MCP, plugins/skills para OpenCode y despliegue de modelos LLM empresariales.",
            path: "/es/open-source",
          },
          {
            name: "Auditoría de Sistemas, Bases de Datos y Rendimiento",
            description:
              "Diseño de arquitectura SOLID/DDD, modelado SQL/NoSQL de alto volumen (MySQL, PostgreSQL, MongoDB, Redis), optimización de consultas y seguridad en servidores.",
            path: "/es",
          },
          {
            name: "Consultoría de Arquitectura de Software",
            description:
              "Asesoría estratégica para startups y empresas en diseño de microservicios, estándares de calidad de código y escalabilidad de productos digitales.",
            path: "/es",
          },
          {
            name: "Automatización de Procesos y Desarrollo de Bots",
            description:
              "Creación de herramientas CLI, auditores estáticos de código, extensiones, bots de integración y flujos automatizados mediante webhooks y APIs.",
            path: "/es/open-source",
          },
        ],
  };
}
