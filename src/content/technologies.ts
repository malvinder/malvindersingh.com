export type Proficiency = "core" | "proficient" | "familiar";

export interface TechNode {
  slug: string;
  name: string;
  summary?: string;
  proficiency?: Proficiency;
  children?: TechNode[];
}

/**
 * The full technology hierarchy. Each node becomes a page at
 * /technologies/<ancestor-slugs>/<slug> via the recursive catch-all route in
 * src/app/technologies/[...slug]/page.tsx — add or reorder nodes here and
 * the routes, breadcrumbs, and static params all follow automatically.
 *
 * Top-level order is deliberate for the /technologies grid (2 columns): each
 * consecutive pair is chosen so their icon-preview rows are roughly the same
 * size, keeping card heights balanced across a row. "System Design Patterns"
 * and "Microservices" are paired because neither has icon-bearing children
 * (they're concepts, not products); "Cloud" and "Mobile" both have 3 icons.
 */
export const technologyTree: TechNode[] = [
  {
    slug: "backend",
    name: "Backend",
    summary:
      "Server-side languages, frameworks, and platforms used to design and scale enterprise APIs, services, and data layers.",
    children: [
      {
        slug: "java",
        name: "Java",
        summary: "15+ years building enterprise systems on the JVM.",
        proficiency: "core",
        children: [
          { slug: "core", name: "Core Java", proficiency: "core" },
          { slug: "advanced", name: "Advanced Java", proficiency: "core" },
          {
            slug: "springboot",
            name: "Spring / Spring Boot",
            summary: "Dependency injection, REST services, and Spring ecosystem tooling.",
            proficiency: "core",
          },
          {
            slug: "hibernate-jpa",
            name: "Hibernate / JPA",
            summary: "ORM, entity modeling, and query optimization.",
            proficiency: "core",
          },
          { slug: "maven-gradle", name: "Maven / Gradle", proficiency: "proficient" },
        ],
      },
      {
        slug: "javascript",
        name: "JavaScript",
        summary: "JavaScript on the server, primarily written in TypeScript.",
        proficiency: "core",
        children: [{ slug: "typescript", name: "TypeScript", proficiency: "core" }],
      },
      {
        slug: "nodejs",
        name: "Node.js",
        summary: "Building APIs, services, and backend workflows on Node.js.",
        proficiency: "core",
        children: [
          { slug: "express", name: "Express", proficiency: "core" },
          { slug: "nestjs", name: "NestJS", proficiency: "core" },
          { slug: "jwt", name: "JWT", proficiency: "core" },
          { slug: "prisma", name: "Prisma", proficiency: "proficient" },
          { slug: "typeorm", name: "TypeORM", proficiency: "proficient" },
          { slug: "sequelize", name: "Sequelize", proficiency: "proficient" },
          { slug: "passport", name: "Passport", proficiency: "proficient" },
          { slug: "joi", name: "Joi", proficiency: "proficient" },
          { slug: "error-handling", name: "Error Handling", proficiency: "core" },
          { slug: "logging", name: "Logging", proficiency: "core" },
          { slug: "ejs", name: "EJS", proficiency: "familiar" },
          { slug: "mustache", name: "Mustache", proficiency: "familiar" },
        ],
      },
      {
        slug: "python",
        name: "Python",
        summary: "Web backends, data processing, and scripting in Python.",
        proficiency: "core",
        children: [
          { slug: "django", name: "Django", proficiency: "core" },
          { slug: "drf", name: "Django REST Framework", proficiency: "core" },
          { slug: "fastapi", name: "FastAPI", proficiency: "proficient" },
          { slug: "flask", name: "Flask", proficiency: "proficient" },
          { slug: "numpy", name: "NumPy", proficiency: "proficient" },
          { slug: "pandas", name: "Pandas", proficiency: "proficient" },
          { slug: "seaborn", name: "Seaborn", proficiency: "familiar" },
          { slug: "matplotlib", name: "Matplotlib", proficiency: "familiar" },
        ],
      },
      {
        slug: "golang",
        name: "Go",
        summary: "Performance-oriented services and tooling.",
        proficiency: "proficient",
      },
      {
        slug: "rust",
        name: "Rust",
        summary: "Systems programming and safety-critical components.",
        proficiency: "familiar",
      },
    ],
  },
  {
    slug: "frontend",
    name: "Frontend",
    summary:
      "Client-side frameworks, state management, and design systems used to build maintainable, responsive UIs.",
    children: [
      {
        slug: "javascript",
        name: "JavaScript",
        summary: "Framework-free, foundational browser JavaScript.",
        children: [
          { slug: "vanilla-js", name: "Vanilla JS", proficiency: "core" },
          { slug: "jquery", name: "jQuery", proficiency: "proficient" },
          { slug: "document", name: "Document", proficiency: "core" },
          { slug: "window", name: "Window", proficiency: "core" },
          { slug: "validations", name: "Validations", proficiency: "core" },
          { slug: "ajax", name: "AJAX", proficiency: "core" },
          { slug: "fetch", name: "Fetch", proficiency: "core" },
        ],
      },
      {
        slug: "reactjs",
        name: "React",
        summary: "React and its surrounding ecosystem for product UIs.",
        children: [
          { slug: "vite", name: "Vite", proficiency: "proficient" },
          { slug: "nextjs", name: "Next.js", proficiency: "core" },
          { slug: "redux", name: "Redux", proficiency: "core" },
          { slug: "redux-toolkit", name: "Redux Toolkit", proficiency: "core" },
          { slug: "redux-thunk", name: "Redux Thunk", proficiency: "core" },
          { slug: "redux-saga", name: "Redux Saga", proficiency: "proficient" },
          { slug: "zustand", name: "Zustand", proficiency: "proficient" },
          { slug: "flux", name: "Flux", proficiency: "familiar" },
          { slug: "micro-frontends", name: "Micro Frontends", proficiency: "proficient" },
        ],
      },
      {
        slug: "angular",
        name: "Angular",
        summary:
          "Angular application architecture from AngularJS through modern Angular.",
        children: [
          { slug: "angularjs", name: "AngularJS", proficiency: "proficient" },
          { slug: "angular-2-18", name: "Angular 2–18", proficiency: "core" },
          { slug: "observables", name: "Observables", proficiency: "core" },
          { slug: "rxjs", name: "RxJS", proficiency: "core" },
        ],
      },
      {
        slug: "vuejs",
        name: "Vue.js",
        summary: "Vue single-page applications.",
        children: [
          { slug: "router", name: "Vue Router", proficiency: "proficient" },
          { slug: "vuex", name: "Vuex", proficiency: "proficient" },
        ],
      },
      {
        slug: "design-frameworks",
        name: "Design Frameworks",
        summary: "UI component and design systems used across projects.",
        children: [
          { slug: "material-ui", name: "Material UI", proficiency: "core" },
          { slug: "bootstrap", name: "Bootstrap", proficiency: "core" },
          { slug: "tailwind", name: "Tailwind CSS", proficiency: "core" },
          { slug: "ant-design", name: "Ant Design", proficiency: "proficient" },
          { slug: "chakra-ui", name: "Chakra UI", proficiency: "proficient" },
          { slug: "radix-ui", name: "Radix UI", proficiency: "proficient" },
        ],
      },
    ],
  },
  {
    slug: "tools",
    name: "Tools",
    summary:
      "Version control, project management, and AI-assisted engineering tools used day to day.",
    children: [
      { slug: "github", name: "GitHub", proficiency: "core" },
      { slug: "bitbucket", name: "Bitbucket", proficiency: "core" },
      { slug: "jira", name: "JIRA", proficiency: "core" },
      { slug: "trello", name: "Trello", proficiency: "proficient" },
      { slug: "kanban", name: "Kanban", proficiency: "core" },
      { slug: "copilot", name: "GitHub Copilot", proficiency: "core" },
      { slug: "claude", name: "Claude", proficiency: "core" },
      { slug: "stitch", name: "Stitch", proficiency: "familiar" },
      { slug: "google-studio", name: "Google AI Studio", proficiency: "familiar" },
    ],
  },
  {
    slug: "logging",
    name: "Logging",
    summary:
      "Observability, monitoring, and logging tools for production systems, among others.",
    children: [
      { slug: "prometheus", name: "Prometheus", proficiency: "proficient" },
      { slug: "new-relic", name: "New Relic", proficiency: "proficient" },
      { slug: "datadog", name: "Datadog", proficiency: "proficient" },
      { slug: "grafana", name: "Grafana", proficiency: "proficient" },
      { slug: "log4j", name: "Log4j", proficiency: "core" },
      { slug: "winston", name: "Winston", proficiency: "core" },
    ],
  },
  {
    slug: "cloud",
    name: "Cloud",
    summary: "Cloud platforms used for hosting, infrastructure, and managed services.",
    children: [
      { slug: "aws", name: "AWS (Amazon Web Services)", proficiency: "core" },
      { slug: "gcp", name: "GCP (Google Cloud Platform)", proficiency: "proficient" },
      { slug: "azure", name: "Azure (Microsoft)", proficiency: "proficient" },
      { slug: "oci", name: "OCI (Oracle Cloud Infrastructure)", proficiency: "familiar" },
    ],
  },
  {
    slug: "mobile",
    name: "Mobile",
    summary: "Native and cross-platform mobile application development.",
    children: [
      { slug: "android-kotlin", name: "Android (Kotlin)", proficiency: "proficient" },
      { slug: "ios-swift", name: "iOS (Swift)", proficiency: "proficient" },
      { slug: "react-native", name: "React Native", proficiency: "core" },
    ],
  },
  {
    slug: "system-design-patterns",
    name: "System Design Patterns",
    summary:
      "Architectural and software design patterns used to build scalable, maintainable systems.",
    children: [
      {
        slug: "singleton",
        name: "Singleton",
        summary:
          "Ensures a class has only one instance and provides a global point of access to it.",
        proficiency: "core",
      },
      {
        slug: "factory",
        name: "Factory",
        summary:
          "Creates objects without exposing the instantiation logic, decoupling clients from concrete classes.",
        proficiency: "core",
      },
      {
        slug: "observer",
        name: "Observer",
        summary:
          "Defines a one-to-many dependency so observers are notified automatically when subject state changes.",
        proficiency: "core",
      },
      {
        slug: "strategy",
        name: "Strategy",
        summary:
          "Encapsulates interchangeable algorithms behind a common interface, selected at runtime.",
        proficiency: "core",
      },
      {
        slug: "repository-pattern",
        name: "Repository",
        summary:
          "Mediates between the domain and data mapping layers, abstracting persistence behind a collection-like API.",
        proficiency: "core",
      },
      {
        slug: "cqrs",
        name: "CQRS",
        summary:
          "Separates read and write models so each can be optimized and scaled independently.",
        proficiency: "proficient",
      },
      {
        slug: "event-sourcing",
        name: "Event Sourcing",
        summary:
          "Persists state as a sequence of events rather than a current snapshot, enabling replay and audit trails.",
        proficiency: "proficient",
      },
      {
        slug: "saga-pattern",
        name: "Saga",
        summary:
          "Coordinates a sequence of local transactions across services, with compensating actions on failure.",
        proficiency: "proficient",
      },
      {
        slug: "circuit-breaker",
        name: "Circuit Breaker",
        summary:
          "Stops repeated calls to a failing dependency, giving it time to recover and preventing cascading failures.",
        proficiency: "core",
      },
      {
        slug: "api-gateway-pattern",
        name: "API Gateway",
        summary:
          "Provides a single entry point that routes, aggregates, and secures requests across backend services.",
        proficiency: "core",
      },
      {
        slug: "pub-sub",
        name: "Pub/Sub",
        summary:
          "Decouples producers and consumers of messages through an intermediary broker or topic.",
        proficiency: "core",
      },
      {
        slug: "strangler-fig",
        name: "Strangler Fig",
        summary:
          "Incrementally replaces a legacy system by routing functionality to new services until the old one can be retired.",
        proficiency: "proficient",
      },
    ],
  },
  {
    slug: "microservices",
    name: "Microservices",
    summary:
      "Architecture patterns and practices for building and operating distributed, service-oriented systems.",
    children: [
      {
        slug: "monolith-to-microservices",
        name: "Monolith to Microservices",
        summary:
          "Incrementally decomposing a monolith into independently deployable services.",
        proficiency: "core",
      },
      {
        slug: "independent-deployments",
        name: "Independent Deployments",
        summary: "Shipping and rolling back each service on its own release cadence.",
        proficiency: "core",
      },
      {
        slug: "granular-scaling",
        name: "Granular Scaling",
        summary:
          "Scaling individual services based on their own load profile rather than the whole system.",
        proficiency: "core",
      },
      {
        slug: "microservices-security",
        name: "Security",
        summary:
          "Service-to-service auth, secrets management, and zero-trust network boundaries.",
        proficiency: "core",
      },
      {
        slug: "microservices-logging",
        name: "Logging",
        summary: "Centralized, correlated logging across distributed services.",
        proficiency: "core",
      },
      {
        slug: "microservices-design-patterns",
        name: "Design Patterns",
        summary:
          "Patterns such as API Gateway, Saga, and Circuit Breaker applied to service architecture.",
        proficiency: "core",
      },
      {
        slug: "fault-tolerant",
        name: "Fault Tolerant",
        summary:
          "Designing services to degrade gracefully and recover automatically from partial failure.",
        proficiency: "core",
      },
      {
        slug: "multi-tenant-architecture",
        name: "Multi-Tenant Architecture",
        summary:
          "Serving multiple customers from shared infrastructure with strong data isolation.",
        proficiency: "proficient",
      },
      {
        slug: "decentralised-data",
        name: "Decentralised Data",
        summary:
          "Each service owns and manages its own data store rather than sharing a central database.",
        proficiency: "core",
      },
      {
        slug: "technology-diversity",
        name: "Technology Diversity",
        summary:
          "Choosing the right language or framework per service instead of one stack-wide standard.",
        proficiency: "proficient",
      },
      {
        slug: "intercommunication-security",
        name: "Intercommunication & Security",
        summary:
          "Secure, reliable communication between services via REST, gRPC, or messaging with mTLS/auth.",
        proficiency: "core",
      },
    ],
  },
  {
    slug: "databases",
    name: "Databases",
    summary: "Relational, NoSQL, vector, and analytical data stores.",
    children: [
      { slug: "mysql", name: "MySQL", proficiency: "core" },
      { slug: "postgresql", name: "PostgreSQL", proficiency: "core" },
      { slug: "mssql", name: "MS SQL Server", proficiency: "proficient" },
      { slug: "dynamodb", name: "DynamoDB", proficiency: "proficient" },
      { slug: "mongodb", name: "MongoDB", proficiency: "core" },
      { slug: "couchdb", name: "CouchDB", proficiency: "familiar" },
      { slug: "neo4j", name: "Neo4j", proficiency: "familiar" },
      {
        slug: "vector-databases",
        name: "Vector Databases",
        summary:
          "Embedding-based similarity search that powers RAG and other AI/LLM applications.",
        proficiency: "proficient",
      },
      { slug: "supabase", name: "Supabase", proficiency: "proficient" },
      { slug: "aws-aurora", name: "AWS Aurora", proficiency: "proficient" },
      { slug: "elasticsearch", name: "Elasticsearch", proficiency: "core" },
      { slug: "data-lakes", name: "Data Lakes", proficiency: "proficient" },
      { slug: "data-warehouses", name: "Data Warehouses", proficiency: "proficient" },
      { slug: "bigquery", name: "BigQuery", proficiency: "proficient" },
      { slug: "firebase", name: "Firebase", proficiency: "core" },
      { slug: "sqlite", name: "SQLite", proficiency: "proficient" },
    ],
  },
  {
    slug: "caching",
    name: "Caching",
    summary: "In-memory and edge caching strategies for performance at scale.",
    children: [
      { slug: "redis", name: "Redis", proficiency: "core" },
      { slug: "memcached", name: "Memcached", proficiency: "proficient" },
      { slug: "varnish", name: "Varnish", proficiency: "familiar" },
      { slug: "in-memory-cache", name: "In-Memory Cache", proficiency: "core" },
      { slug: "elasticache", name: "AWS ElastiCache", proficiency: "proficient" },
      { slug: "aerospike", name: "Aerospike", proficiency: "familiar" },
    ],
  },
];
