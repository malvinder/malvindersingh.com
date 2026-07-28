import type { IconType } from "react-icons";
import {
  SiAngular,
  SiAntdesign,
  SiApachecouchdb,
  SiApachemaven,
  SiBitbucket,
  SiBootstrap,
  SiChakraui,
  SiClaude,
  SiDatadog,
  SiDjango,
  SiEjs,
  SiElasticsearch,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiGithub,
  SiGithubcopilot,
  SiGo,
  SiGooglebigquery,
  SiGooglecloud,
  SiGooglegemini,
  SiGrafana,
  SiHibernate,
  SiJavascript,
  SiJira,
  SiJquery,
  SiJsonwebtokens,
  SiKotlin,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNeo4J,
  SiNestjs,
  SiNewrelic,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPassport,
  SiPostgresql,
  SiPrisma,
  SiPrometheus,
  SiPython,
  SiRadixui,
  SiReact,
  SiRedis,
  SiRedux,
  SiRust,
  SiSequelize,
  SiSpringboot,
  SiSqlite,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTrello,
  SiTypeorm,
  SiTypescript,
  SiVite,
  SiVuedotjs,
} from "react-icons/si";
import { FaAws, FaJava, FaMicrosoft } from "react-icons/fa6";

export interface TechIcon {
  Icon: IconType;
  /** Brand color (hex) — icons render on a neutral chip so this always reads well. */
  color: string;
}

/**
 * Maps a technology node's slug to its brand logo + color. Keyed by slug
 * (not full path) since the same technology can appear under different
 * parents (e.g. "javascript" under both backend and frontend) with the same
 * icon either way. Nodes with no entry here (mostly concepts rather than
 * products — "Error Handling", "Observables", "CQRS", etc. — or products
 * with no available brand mark, like AWS/DynamoDB) simply render without a
 * logo chip.
 */
export const techIconMap: Record<string, TechIcon> = {
  // Backend
  java: { Icon: FaJava, color: "#ED8B00" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  nodejs: { Icon: SiNodedotjs, color: "#5FA04E" },
  python: { Icon: SiPython, color: "#3776AB" },
  golang: { Icon: SiGo, color: "#00ADD8" },
  rust: { Icon: SiRust, color: "#DEA584" },
  springboot: { Icon: SiSpringboot, color: "#6DB33F" },
  "hibernate-jpa": { Icon: SiHibernate, color: "#59666C" },
  "maven-gradle": { Icon: SiApachemaven, color: "#C71A36" },
  express: { Icon: SiExpress, color: "#454545" },
  nestjs: { Icon: SiNestjs, color: "#E0234E" },
  jwt: { Icon: SiJsonwebtokens, color: "#000000" },
  prisma: { Icon: SiPrisma, color: "#2D3748" },
  typeorm: { Icon: SiTypeorm, color: "#E83524" },
  sequelize: { Icon: SiSequelize, color: "#52B0E7" },
  passport: { Icon: SiPassport, color: "#34E27A" },
  ejs: { Icon: SiEjs, color: "#B4CA65" },
  django: { Icon: SiDjango, color: "#092E20" },
  drf: { Icon: SiDjango, color: "#092E20" },
  fastapi: { Icon: SiFastapi, color: "#009688" },
  flask: { Icon: SiFlask, color: "#454545" },
  numpy: { Icon: SiNumpy, color: "#013243" },
  pandas: { Icon: SiPandas, color: "#150458" },

  // Frontend
  "vanilla-js": { Icon: SiJavascript, color: "#F7DF1E" },
  jquery: { Icon: SiJquery, color: "#0769AD" },
  reactjs: { Icon: SiReact, color: "#61DAFB" },
  vite: { Icon: SiVite, color: "#646CFF" },
  nextjs: { Icon: SiNextdotjs, color: "#454545" },
  redux: { Icon: SiRedux, color: "#764ABC" },
  "redux-toolkit": { Icon: SiRedux, color: "#764ABC" },
  "redux-thunk": { Icon: SiRedux, color: "#764ABC" },
  "redux-saga": { Icon: SiRedux, color: "#764ABC" },
  angular: { Icon: SiAngular, color: "#DD0031" },
  "angular-2-18": { Icon: SiAngular, color: "#DD0031" },
  angularjs: { Icon: SiAngular, color: "#E23237" },
  vuejs: { Icon: SiVuedotjs, color: "#4FC08D" },
  router: { Icon: SiVuedotjs, color: "#4FC08D" },
  vuex: { Icon: SiVuedotjs, color: "#4FC08D" },
  "material-ui": { Icon: SiMui, color: "#007FFF" },
  bootstrap: { Icon: SiBootstrap, color: "#7952B3" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  "ant-design": { Icon: SiAntdesign, color: "#0170FE" },
  "chakra-ui": { Icon: SiChakraui, color: "#319795" },
  "radix-ui": { Icon: SiRadixui, color: "#161618" },

  // Cloud (Azure and OCI have no dedicated logos in the available icon sets —
  // FaMicrosoft stands in for Azure; OCI is left without an icon)
  aws: { Icon: FaAws, color: "#FF9900" },
  gcp: { Icon: SiGooglecloud, color: "#4285F4" },
  azure: { Icon: FaMicrosoft, color: "#0078D4" },

  // Mobile
  "android-kotlin": { Icon: SiKotlin, color: "#7F52FF" },
  "ios-swift": { Icon: SiSwift, color: "#F05138" },
  "react-native": { Icon: SiReact, color: "#61DAFB" },

  // Tools
  github: { Icon: SiGithub, color: "#181717" },
  bitbucket: { Icon: SiBitbucket, color: "#0052CC" },
  jira: { Icon: SiJira, color: "#0052CC" },
  trello: { Icon: SiTrello, color: "#0079BF" },
  copilot: { Icon: SiGithubcopilot, color: "#000000" },
  claude: { Icon: SiClaude, color: "#D97757" },
  "google-studio": { Icon: SiGooglegemini, color: "#8E75B2" },

  // Databases
  mysql: { Icon: SiMysql, color: "#4479A1" },
  postgresql: { Icon: SiPostgresql, color: "#4169E1" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  couchdb: { Icon: SiApachecouchdb, color: "#E42528" },
  neo4j: { Icon: SiNeo4J, color: "#4581C3" },
  supabase: { Icon: SiSupabase, color: "#3FCF8E" },
  elasticsearch: { Icon: SiElasticsearch, color: "#005571" },
  bigquery: { Icon: SiGooglebigquery, color: "#669DF6" },
  firebase: { Icon: SiFirebase, color: "#FFCA28" },
  sqlite: { Icon: SiSqlite, color: "#003B57" },

  // Caching
  redis: { Icon: SiRedis, color: "#DC382D" },

  // Logging / observability
  prometheus: { Icon: SiPrometheus, color: "#E6522C" },
  "new-relic": { Icon: SiNewrelic, color: "#1CE783" },
  datadog: { Icon: SiDatadog, color: "#632CA6" },
  grafana: { Icon: SiGrafana, color: "#F46800" },
};

export function getTechIcon(slug: string): TechIcon | undefined {
  return techIconMap[slug];
}

interface HasChildren {
  slug: string;
  children?: HasChildren[];
}

/** Collects up to `limit` descendant slugs (depth-first) that have a mapped icon — used for category preview rows. */
export function collectIconSlugs(node: HasChildren, limit = 6): string[] {
  const found: string[] = [];

  function walk(current: HasChildren) {
    if (found.length >= limit) return;
    if (techIconMap[current.slug] && current.slug !== node.slug) {
      found.push(current.slug);
    }
    for (const child of current.children ?? []) {
      if (found.length >= limit) return;
      walk(child);
    }
  }

  walk(node);
  return found;
}
