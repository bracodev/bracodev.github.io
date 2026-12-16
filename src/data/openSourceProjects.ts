import type { SupportedLocale } from "../i18n/locales";

export interface OpenSourceRepositoryItem {
  slug: string;
  name: string;
  category: Record<SupportedLocale, string>;
  summary: Record<SupportedLocale, string>;
  highlights: Record<SupportedLocale, string[]>;
  technologies: string[];
  repositoryUrl: string;
  installCommand: string;
  license: string;
  version: string;
}

export const bracodevIaOrganizationUrl = "https://github.com/bracodev-ia";

export const openSourceRepositories: OpenSourceRepositoryItem[] = [
  {
    slug: "bdev-sql-nplus1-sniffer",
    name: "bdev-sql-nplus1-sniffer",
    category: {
      es: "Skill para Agentes IA",
      en: "AI Agent Skill",
    },
    summary: {
      es: "Analiza la lógica de acceso a datos y ciclos ORM para detectar y resolver cuellos de botella de consultas SQL N+1 antes de llegar a producción.",
      en: "Scans application data-access layers and ORM loops to pinpoint and resolve SQL N+1 query bottlenecks before production.",
    },
    highlights: {
      es: [
        "Detecta acceso perezoso (lazy loading) dentro de bucles e iteradores asíncronos",
        "Compatible con proyectos PHP, TypeScript, JavaScript, Python y Ruby",
        "Sugiere refactorizaciones concretas con eager loading y consultas por lotes",
      ],
      en: [
        "Detects lazy ORM property access inside iteration loops and async callbacks",
        "Supports PHP, TypeScript, JavaScript, Python, and Ruby codebases",
        "Proposes concrete eager-loading and batch query refactors",
      ],
    },
    technologies: ["TypeScript", "OpenCode", "SQL", "Static Analysis"],
    repositoryUrl: "https://github.com/bracodev-ia/bdev-sql-nplus1-sniffer",
    installCommand:
      "git clone https://github.com/bracodev-ia/bdev-sql-nplus1-sniffer.git ~/.config/opencode/skills/bdev-sql-nplus1-sniffer",
    license: "Apache-2.0",
    version: "0.0.3",
  },
  {
    slug: "bdev-env-drift-auditor",
    name: "bdev-env-drift-auditor",
    category: {
      es: "Regla y Auditoría DevOps",
      en: "DevOps Coding Rule",
    },
    summary: {
      es: "Audita las referencias de variables de entorno en el código fuente frente a plantillas .env.example para prevenir fallos de configuración.",
      en: "Cross-references environment variable lookups in source code against .env.example templates to prevent runtime configuration drift.",
    },
    highlights: {
      es: [
        "Detecta claves faltantes, huérfanas o con valores por defecto ocultos",
        "Nunca lee archivos .env reales con secretos de producción",
        "Soporta múltiples formatos (.env.example, .env.template, .env.schema.json)",
      ],
      en: [
        "Identifies missing keys, unused variables, and masked conditional defaults",
        "Never reads live .env files containing sensitive credentials",
        "Supports multiple template formats (.env.example, .env.template, .env.schema.json)",
      ],
    },
    technologies: ["TypeScript", "OpenCode", "DevOps", "CI/CD"],
    repositoryUrl: "https://github.com/bracodev-ia/bdev-env-drift-auditor",
    installCommand:
      "git clone https://github.com/bracodev-ia/bdev-env-drift-auditor.git ~/.config/opencode/skills/bdev-env-drift-auditor",
    license: "Apache-2.0",
    version: "0.0.3",
  },
  {
    slug: "bdev-migration-rollback-verifier",
    name: "bdev-migration-rollback-verifier",
    category: {
      es: "Verificador de Migraciones",
      en: "Database Migration Verifier",
    },
    summary: {
      es: "Verifica que las migraciones de base de datos cuenten con rutas de rollback reversibles y advierte sobre operaciones destructivas.",
      en: "Audits database migration files to ensure reversible rollback paths and flags destructive or table-locking schema operations.",
    },
    highlights: {
      es: [
        "Verifica simetría entre bloques up() y down() en 8 frameworks distintos",
        "Detecta DROP TABLE, DROP COLUMN y columnas NOT NULL sin valor por defecto",
        "Análisis estático puro sin establecer conexiones a bases de datos",
      ],
      en: [
        "Verifies symmetry between up() and down() blocks across 8 migration frameworks",
        "Flags DROP TABLE, DROP COLUMN, and non-nullable columns without defaults",
        "Pure static analysis with zero live database connections",
      ],
    },
    technologies: [
      "TypeScript",
      "OpenCode",
      "Migrations",
      "PostgreSQL / MySQL",
    ],
    repositoryUrl:
      "https://github.com/bracodev-ia/bdev-migration-rollback-verifier",
    installCommand:
      "pnpm dlx bdev-migration-rollback-verifier ./database/migrations --strict",
    license: "Apache-2.0",
    version: "0.0.3",
  },
  {
    slug: "llm-agents-compacts",
    name: "llm-agents-compacts",
    category: {
      es: "Modelos Compactos Ollama",
      en: "Compact Ollama Models",
    },
    summary: {
      es: "Definiciones compactas de Modelfile para Ollama y configuraciones optimizadas para ejecutar agentes de programación locales de baja latencia.",
      en: "Compact Ollama Modelfile definitions, tuned parameter presets, and helpers engineered for low-latency local AI coding agents.",
    },
    highlights: {
      es: [
        "Perfiles especializados (argon, helium, krypton, neon) según complejidad de tarea",
        "Bajo consumo de VRAM optimizado para ejecución local en estaciones de trabajo",
        "Instalación automatizada e integración directa con OpenCode",
      ],
      en: [
        "Specialized profiles (argon, helium, krypton, neon) tailored by task complexity",
        "Low VRAM footprint tuned for local workstation execution",
        "One-command provisioning and direct OpenCode provider integration",
      ],
    },
    technologies: ["Ollama", "OpenCode", "LLM", "Shell"],
    repositoryUrl: "https://github.com/bracodev-ia/llm-agents-compacts",
    installCommand:
      "curl -fsSL https://raw.githubusercontent.com/bracodev-ia/llm-agents-compacts/main/install.sh | bash",
    license: "Apache-2.0",
    version: "0.1.0",
  },
];
