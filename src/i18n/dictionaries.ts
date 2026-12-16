import type { SupportedLocale } from "./locales";
import cmsSiteConfig from "./config.json";

export const uiDictionaries = {
  en: {
    brand: cmsSiteConfig.en,
    seo: {
      defaultDescription:
        "BRACODEV (BDEV) | 16+ years of experience in software & database architecture, full-stack development, DevOps, AWS cloud infrastructure, AI & systems auditing.",
      ogLocale: "en_US",
      ogAlternateLocale: "es_ES",
    },
    nav: {
      about: "About",
      stack: "Stack",
      ai: "AI",
      services: "Services",
      portfolio: "Portfolio",
      blog: "Blog",
      contactCta: "Contact Me ↗",
      switchLanguageLabel: "ES",
    },
    footer: {
      tagline: "Built with ☕ and code",
      copyright: "© 2026 BRACODEV (BDEV)",
      brandLabel: "Brand",
      termsLabel: "Terms & Conditions",
      privacyLabel: "Privacy Policy",
    },
    home: {
      pageTitle: "BRACODEV | Full-Stack & AI Developer",
      badge: "FULL-STACK & AI DEVELOPER",
      greeting: "Hi, I'm",
      brand: "BRACODEV",
      roles: "Senior Fullstack Developer & DevOps Lead",
      description:
        "Building scalable digital experiences with modern technologies specializing in enterprise solutions, cloud architecture, and AI integration.",
      viewProjects: "View Projects",
      viewProject: "View Project ↗",
      github: "GitHub",
      aboutLabel: "ABOUT ME",
      aboutTitle: "Building robust solutions for complex challenges",
      aboutText:
        "With over 16 years of experience in full-stack development, I specialize in building scalable web applications using Laravel, Vue.js, and cloud infrastructure.",
      talk: "Let's Talk",
      skillsLabel: "MY SKILLS",
      skillsTitle: "Technologies I master",
      projectsLabel: "FEATURED PROJECTS",
      projectsTitle: "Work that speaks for itself",
      viewMoreProjects: "View More Projects →",
      aiTitle: "AI-Enhanced Development",
      aiSubtitle: "Building solutions that leverage AI as a force multiplier",
      aiQuote: "I don't just use AI tools — I engineer them to solve problems.",
      aiToolsLabel: "Tools I work with:",
      whatILabel: "WHAT I CAN BUILD",
      whatITitle: "From Idea to Reality",
      whatISubtitle:
        "Custom solutions tailored to your business needs, powered by modern technologies and AI.",
      contactLabel: "CONTACT",
      contactTitle: "Have a project in mind?",
      contactText:
        "I'm currently available for freelance projects and full-time opportunities. Let's discuss how I can help bring your vision to life.",
      contactBtn: "Get in Touch",
      viewMore: "View More Projects →",
      services: {
        eyebrow: "WHAT I CAN BUILD",
        title: "From Idea to Reality",
        subtitle:
          "Custom solutions tailored to your business needs, powered by modern technologies and AI.",
        categories: {
          webApps: {
            title: "Web Applications",
            description:
              "Building responsive, scalable web applications for enterprises and startups. From CRM systems to e-commerce platforms.",
            items: [
              "CRM Systems",
              "Admin Dashboards",
              "SaaS Platforms",
              "E-commerce Stores",
              "Custom Web Apps",
              "API Development",
            ],
          },
          bots: {
            title: "Bots & Automation",
            description:
              "Automating workflows and enhancing communication through intelligent bot integrations.",
            items: [
              "Telegram Bots",
              "WhatsApp Integration",
              "Workflow Automation",
              "Scheduled Tasks",
            ],
          },
          websites: {
            title: "Websites & SEO",
            description:
              "Professional websites optimized for search engines and conversion.",
            items: [
              "Corporate Websites",
              "Landing Pages",
              "SEO Optimization",
              "WordPress Development",
            ],
          },
          ai: {
            title: "AI Solutions",
            description:
              "Integrating cutting-edge AI capabilities into your applications. From chatbots to predictive analytics, I help leverage the power of artificial intelligence.",
            items: [
              "Custom AI Agents",
              "Machine Learning Integration",
              "NLP & Text Processing",
              "Automated Workflows",
            ],
          },
          architecture: {
            title: "Architecture",
            description:
              "Robust, scalable, and maintainable architecture for enterprise applications. Following best practices and modern design patterns.",
            items: [
              "Microservices Design",
              "Cloud-Native Solutions",
              "Event-Driven Systems",
              "API-First Development",
            ],
          },
          customDev: {
            title: "Custom Programming",
            items: [
              "Custom Web Apps",
              "API Development",
              "Third-party Integrations",
              "Legacy Modernization",
            ],
          },
          cloud: {
            title: "Cloud & DevOps",
            description:
              "Scalable cloud infrastructure and automated deployment pipelines.",
            items: [
              "AWS Infrastructure",
              "CI/CD Pipelines",
              "Serverless Apps",
              "Docker & Kubernetes",
            ],
          },
        },
        testimonial: {
          quote:
            "Working with BRACODEV transformed our digital presence. The attention to detail and technical expertise exceeded all expectations.",
          label: "Client Testimonial",
          company: "Various Companies",
        },
      },
      projects: {
        timHortons: {
          title: "Tim Hortons Panamá",
          description:
            "Enterprise e-commerce platform for Panama's largest coffee chain. Full online ordering system with real-time inventory and payment integration.",
        },
        kuentro: {
          title: "Kuentro",
          description:
            "Real-time fundraising and donor management platform. Features live donation tracking, recurring giving, and comprehensive donor dashboards.",
        },
        flexPark: {
          title: "FlexPark",
          description:
            "Smart parking management system with real-time space detection, automated payment processing, and mobile app for drivers.",
        },
        diggerso: {
          title: "Diggerso Group",
          description:
            "Corporate website with integrated contact management, service showcase, and multi-language support for construction company.",
        },
      },
    },
    portfolio: {
      pageTitle:
        "Portfolio | BRACODEV (BDEV) — Software Architecture, Full-Stack, DevOps & AI",
      brandHeading: "BRACODEV (BDEV)",
      role: "Software & Database Architect · Full-Stack Developer · DevOps & AI Lead · Systems Auditor",
      bio: "16+ years of experience designing scalable software and high-volume databases, building full-stack platforms, automating AWS & Docker cloud infrastructure, integrating AI workflows, and auditing critical systems.",
      linkedin: "LinkedIn",
      contact: "Contact",
      github: "GitHub",
      techStack: "Tech Stack",
      search: "Search projects...",
      all: "All",
      featured: "Featured Projects",
      loadMore: "Load More Projects",
      projectsCount: "16 projects",
      contactLabel: "CONTACT",
      contactTitle: "Have a project in mind?",
      contactText:
        "Available for software architecture, full-stack engineering, DevOps cloud infrastructure, and AI automation projects. Let's discuss how BRACODEV can help.",
      contactBtn: "Get in Touch",
    },
    blog: {
      pageTitle:
        "Tech Blog | BRACODEV (BDEV) — SOLID Architecture, Databases, DevOps & AI",
      pageDescription:
        "Technical articles by BRACODEV (BDEV) on scalable SOLID software architecture, high-volume database optimization, AWS cloud infrastructure, DevOps, and AI engineering.",
      eyebrow: "ENGINEERING ARTICLES",
      heading: "Tech Blog",
      subtitle:
        "Deep dives into scalable SOLID architectures, relational & NoSQL database performance, AWS cloud infrastructure, DevOps automation, and AI tooling.",
      searchPlaceholder: "Search articles by topic or tag...",
      allTag: "All",
      readMore: "Read Article →",
      backToBlog: "← Back to Blog",
      emptyMessage: "No technical articles published in this language yet.",
      minutesLabel: "min read",
    },
  },
  es: {
    brand: cmsSiteConfig.es,
    seo: {
      defaultDescription:
        "BRACODEV (BDEV) | Más de 16 años de experiencia en arquitectura de software y bases de datos, desarrollo full-stack, DevOps, cloud AWS, IA y auditoría de sistemas.",
      ogLocale: "es_ES",
      ogAlternateLocale: "en_US",
    },
    nav: {
      about: "Sobre Mí",
      stack: "Stack",
      ai: "IA",
      services: "Servicios",
      portfolio: "Portafolio",
      blog: "Blog",
      contactCta: "Contáctame ↗",
      switchLanguageLabel: "EN",
    },
    footer: {
      tagline: "Hecho con ☕ y código",
      copyright: "© 2026 BRACODEV (BDEV)",
      brandLabel: "Brand",
      termsLabel: "Términos y condiciones",
      privacyLabel: "Política de privacidad",
    },
    home: {
      pageTitle: "BRACODEV | Desarrollador Full-Stack & IA",
      badge: "DESARROLLADOR FULL-STACK & IA",
      greeting: "Hola, soy",
      brand: "BRACODEV",
      roles: "Desarrollador Fullstack Senior & DevOps Lead",
      description:
        "Creando experiencias digitales escalables con tecnologías modernas, especializándome en soluciones empresariales, arquitectura en la nube e integración de IA.",
      viewProjects: "Ver Proyectos",
      viewProject: "Ver Proyecto ↗",
      github: "GitHub",
      aboutLabel: "SOBRE MÍ",
      aboutTitle: "Construyendo soluciones robustas para desafíos complejos",
      aboutText:
        "Con más de 16 años de experiencia en desarrollo fullstack, me especializo en crear aplicaciones web escalables usando Laravel, Vue.js e infraestructura en la nube.",
      talk: "Hablemos",
      skillsLabel: "MIS HABILIDADES",
      skillsTitle: "Tecnologías que domino",
      projectsLabel: "PROYECTOS DESTACADOS",
      projectsTitle: "Trabajos que hablan por sí mismos",
      viewMoreProjects: "Ver Más Proyectos →",
      aiTitle: "Desarrollo Mejorado con IA",
      aiSubtitle:
        "Creando soluciones que aprovechan la IA como multiplicador de fuerzas",
      aiQuote:
        "No solo uso herramientas de IA — las diseño para resolver problemas.",
      aiToolsLabel: "Herramientas con las que trabajo:",
      whatILabel: "QUÉ PUEDO CONSTRUIR",
      whatITitle: "De la Idea a la Realidad",
      whatISubtitle:
        "Soluciones personalizadas adaptadas a las necesidades de tu negocio, impulsadas por tecnologías modernas e IA.",
      contactLabel: "CONTACTO",
      contactTitle: "¿Tienes un proyecto en mente?",
      contactText:
        "Actualmente estoy disponible para proyectos freelance y oportunidades de tiempo completo. Discutamos cómo puedo ayudarte a hacer realidad tu visión.",
      contactBtn: "Contáctame",
      viewMore: "Ver Más Proyectos →",
      services: {
        eyebrow: "QUÉ PUEDO CONSTRUIR",
        title: "De la Idea a la Realidad",
        subtitle:
          "Soluciones personalizadas adaptadas a las necesidades de tu negocio, impulsadas por tecnologías modernas e IA.",
        categories: {
          webApps: {
            title: "Aplicaciones Web",
            description:
              "Construyendo aplicaciones web responsivas y escalables para empresas y startups. Desde sistemas CRM hasta plataformas de e-commerce.",
            items: [
              "Sistemas CRM",
              "Paneles de Admin",
              "Plataformas SaaS",
              "Tiendas E-commerce",
              "Apps Web Personalizadas",
              "Desarrollo de API",
            ],
          },
          bots: {
            title: "Bots y Automatización",
            description:
              "Automatizando flujos de trabajo y mejorando la comunicación mediante integraciones de bots inteligentes.",
            items: [
              "Bots de Telegram",
              "Integración con WhatsApp",
              "Automatización de Flujos",
              "Tareas Programadas",
            ],
          },
          websites: {
            title: "Sitios Web y SEO",
            description:
              "Sitios web profesionales optimizados para motores de búsqueda y conversión.",
            items: [
              "Sitios Corporativos",
              "Landing Pages",
              "Optimización SEO",
              "Desarrollo con WordPress",
            ],
          },
          ai: {
            title: "Soluciones de IA",
            description:
              "Integrando capacidades de IA de vanguardia en tus aplicaciones. Desde chatbots hasta análisis predictivo, ayudo a aprovechar el poder de la inteligencia artificial.",
            items: [
              "Agentes de IA Personalizados",
              "Integración de Machine Learning",
              "NLP y Procesamiento de Texto",
              "Flujos de Trabajo Automatizados",
            ],
          },
          architecture: {
            title: "Arquitectura",
            description:
              "Arquitectura robusta, escalable y mantenible para aplicaciones empresariales. Siguiendo mejores prácticas y patrones de diseño modernos.",
            items: [
              "Diseño de Microservicios",
              "Soluciones Cloud-Native",
              "Sistemas Dirigidos por Eventos",
              "Desarrollo API-First",
            ],
          },
          customDev: {
            title: "Programación Personalizada",
            items: [
              "Apps Web Personalizadas",
              "Desarrollo de API",
              "Integraciones de Terceros",
              "Modernización de Legacy",
            ],
          },
          cloud: {
            title: "Cloud y DevOps",
            description:
              "Infraestructura cloud escalable y pipelines de despliegue automatizados.",
            items: [
              "Infraestructura AWS",
              "Pipelines CI/CD",
              "Apps Serverless",
              "Docker y Kubernetes",
            ],
          },
        },
        testimonial: {
          quote:
            "Trabajar con BRACODEV transformó nuestra presencia digital. La atención al detalle y la experiencia técnica superaron todas las expectativas.",
          label: "Testimonio de Cliente",
          company: "Varias Empresas",
        },
      },
      projects: {
        timHortons: {
          title: "Tim Hortons Panamá",
          description:
            "Plataforma de e-commerce empresarial para la cadena de cafés más grande de Panamá. Sistema completo de pedidos en línea con inventario en tiempo real e integración de pagos.",
        },
        kuentro: {
          title: "Kuentro",
          description:
            "Plataforma de crowdfunding y gestión de donantes en tiempo real. Incluye seguimiento de donaciones en vivo, donaciones recurrentes y painéis completos de donors.",
        },
        flexPark: {
          title: "FlexPark",
          description:
            "Sistema inteligente de gestión de estacionamientos con detección de espacios en tiempo real, procesamiento de pagos automatizado y aplicación móvil para conductores.",
        },
        diggerso: {
          title: "Diggerso Group",
          description:
            "Sitio web corporativo con gestión de contactos integrada, exhibición de servicios y soporte multilingüe para empresa constructora.",
        },
      },
    },
    portfolio: {
      pageTitle:
        "Portafolio | BRACODEV (BDEV) — Arquitectura de Software, Full-Stack, DevOps e IA",
      brandHeading: "BRACODEV (BDEV)",
      role: "Arquitecto de Software y Bases de Datos · Desarrollador Full-Stack · DevOps e IA · Auditor de Sistemas",
      bio: "Más de 16 años de experiencia diseñando arquitectura de software y bases de datos de alto volumen, desarrollando plataformas full-stack, automatizando infraestructura cloud en AWS y Docker, integrando flujos con IA y auditando sistemas.",
      linkedin: "LinkedIn",
      contact: "Contacto",
      github: "GitHub",
      techStack: "Stack Tecnológico",
      search: "Buscar proyectos...",
      all: "Todos",
      featured: "Proyectos Destacados",
      loadMore: "Cargar Más Proyectos",
      projectsCount: "16 proyectos",
      contactLabel: "CONTACTO",
      contactTitle: "¿Tienes un proyecto en mente?",
      contactText:
        "Disponible para consultoría en arquitectura de software, desarrollo full-stack, infraestructura DevOps en la nube e integración de IA. Conversemos sobre tu proyecto.",
      contactBtn: "Contáctame",
    },
    blog: {
      pageTitle:
        "Blog Técnico | BRACODEV (BDEV) — Arquitectura SOLID, Bases de Datos, DevOps e IA",
      pageDescription:
        "Artículos técnicos de BRACODEV (BDEV) sobre arquitectura de software escalable SOLID, optimización de bases de datos de alto volumen, infraestructura AWS, DevOps e ingeniería con IA.",
      eyebrow: "ARTÍCULOS DE INGENIERÍA",
      heading: "Blog",
      subtitle:
        "Análisis profundos sobre arquitectura escalable SOLID, rendimiento en bases de datos relacionales y NoSQL, infraestructura cloud en AWS, automatización DevOps y herramientas de IA.",
      searchPlaceholder: "Buscar artículos por tema o etiqueta...",
      allTag: "Todos",
      readMore: "Leer Artículo →",
      backToBlog: "← Volver al Blog",
      emptyMessage: "Aún no hay artículos técnicos publicados en este idioma.",
      minutesLabel: "min de lectura",
    },
  },
} as const;

export type UiDictionary = (typeof uiDictionaries)[SupportedLocale];
