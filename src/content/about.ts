export const profileParagraphs: string[] = [
  "I'm a Solution Architect and Principal Engineer with 15+ years of experience designing, building, and scaling enterprise applications, distributed systems, and cloud-based platforms across startup and enterprise environments. My background spans backend engineering, full-stack development, microservices architecture, API design, cloud infrastructure, performance optimization, and production support — using Java, Python, Node.js, TypeScript, Go, Rust, PHP, React, Angular, Next.js, PostgreSQL, MySQL, MongoDB, Redis, Elasticsearch, AWS, Docker, Kubernetes, and CI/CD pipelines.",
  "I've delivered high-traffic, business-critical systems including booking and scheduling platforms, payment integrations, search-driven applications, authentication services, real-time features, and third-party system integrations — combining hands-on engineering depth with technical leadership, architecture ownership, mentoring, and cross-functional collaboration.",
  "I'm currently focused on senior engineering and architecture opportunities involving backend systems, cloud-native platforms, AI-enabled applications, and full-stack product development — particularly roles that call for end-to-end ownership, strong technical decision-making, and delivery excellence.",
];

export interface EducationEntry {
  institution: string;
  credential: string;
  location: string;
  startYear: string;
  endYear: string;
}

export const education: EducationEntry[] = [
  {
    institution: "NIIT",
    credential: "Diploma: .Net / Java / SQL / Testing / Architecture",
    location: "Chandigarh, India",
    startYear: "2008",
    endYear: "2011",
  },
  {
    institution: "Punjabi University",
    credential: "Bachelor of Commerce",
    location: "Patiala, India",
    startYear: "2006",
    endYear: "2009",
  },
];
