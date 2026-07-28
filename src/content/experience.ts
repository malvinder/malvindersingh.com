export interface ExperienceEntry {
  slug: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  bullets: string[];
  stack: string[];
}

/** Reverse-chronological, matching the order on the resume and LinkedIn. */
export const experience: ExperienceEntry[] = [
  {
    slug: "newfold-digital",
    company: "Newfold Digital",
    role: "Principal Engineer",
    location: "Mumbai, India (Remote)",
    startDate: "2024-10",
    endDate: "2026-03",
    summary:
      "Owned end-to-end architecture for core web platforms — frontend, backend, and cloud infrastructure — while leading modernization and AI-assisted engineering initiatives.",
    bullets: [
      "Led end-to-end architecture across frontend, backend, and cloud infrastructure, driving decisions for scalability, maintainability, and long-term product evolution.",
      "Provided technical leadership to cross-functional teams, reviewing complex implementations and resolving architectural bottlenecks across UI, APIs, services, and platform layers.",
      "Defined modern architecture patterns for React, Angular, Node.js, Java, and Python, guiding incremental modernization of legacy applications with minimal delivery risk.",
      "Owned build, release, and deployment strategy across environments, improving CI/CD, automated testing, and rollback readiness with Docker, Kubernetes, and GitOps-style deployments.",
      "Standardized legacy codebases into modular, reusable application layers and shared design systems, accelerating delivery across products and teams.",
      "Applied AI-assisted engineering workflows (Cursor, GitHub Copilot) and supported LLM-enabled product features, including chatbot experiences and backend task orchestration.",
    ],
    stack: [
      "React",
      "Angular",
      "Node.js",
      "Java",
      "Python",
      "Docker",
      "Kubernetes",
      "AWS",
    ],
  },
  {
    slug: "rda-labs",
    company: "RDA Labs Pvt Ltd",
    role: "Technical Lead",
    location: "Bangalore, India (Remote)",
    startDate: "2021-05",
    endDate: "2024-09",
    summary:
      "Led architecture and delivery of business-critical React/TypeScript/Node.js systems, mentoring engineers and driving frontend performance improvements.",
    bullets: [
      "Partnered with UI/UX, product, and business stakeholders to translate requirements into scalable, maintainable technical solutions.",
      "Led the design and architecture of business-critical software using React, TypeScript, and Node.js, with strong emphasis on scalability.",
      "Provided technical guidance and mentorship to junior engineers, running enablement sessions on React and frontend architecture.",
      "Performed detailed code reviews to reduce technical debt and address security and maintainability concerns early in delivery.",
      "Identified and resolved performance bottlenecks across React applications, improving rendering behavior and responsiveness.",
      "Integrated IoT applications and external APIs, ensuring reliable communication between frontend, backend, and connected devices.",
    ],
    stack: ["React", "TypeScript", "Node.js"],
  },
  {
    slug: "founder-and-lightning",
    company: "Founder & Lightning",
    role: "Senior Software Engineer",
    location: "Mohali, India",
    startDate: "2019-10",
    endDate: "2021-05",
    summary:
      "Built full-stack web and mobile applications end to end, from React UI components to React Native/Swift mobile apps and deployment pipelines.",
    bullets: [
      "Built and delivered reusable UI components and application pages using ReactJS, focused on maintainability and responsiveness.",
      "Developed mobile applications using React Native and Swift for cross-platform and native iOS requirements.",
      "Managed deployment workflows on Heroku and configured delivery pipelines for smoother, more consistent releases.",
      "Led full-stack application development from concept through implementation, deployment, and post-release support.",
      "Applied security best practices and conducted regular security reviews with security-focused teams.",
    ],
    stack: ["React", "React Native", "Swift", "Heroku"],
  },
  {
    slug: "duck-creek-technologies",
    company: "Duck Creek Technologies",
    role: "Associate Manager",
    location: "Chandigarh, India",
    startDate: "2018-06",
    endDate: "2019-10",
    summary:
      "Led Java-based and mobile application development while managing a small engineering team and driving CI/CD adoption.",
    bullets: [
      "Led application development across Java-based systems and mobile platforms (React Native, Android, iOS) with a focus on delivery quality.",
      "Managed a small engineering team and contributed to architecture decisions for scalable, maintainable solutions.",
      "Supported deployment planning and contributed to CI/CD initiatives for faster, more reliable delivery.",
      "Created and maintained technical documentation for frontend and backend components, reducing dependency on tribal knowledge.",
    ],
    stack: ["Java", "React Native", "Android", "iOS"],
  },
  {
    slug: "yapapp-india",
    company: "Yapapp India Pvt Ltd",
    role: "Technical Team Lead",
    location: "Mohali, India",
    startDate: "2017-09",
    endDate: "2018-06",
    summary:
      "Structured and led full-lifecycle delivery of web and mobile products across Node.js, React, Python Django, and Java Spring Boot.",
    bullets: [
      "Led design and development of end-to-end applications across Node.js, ReactJS, Python Django, Java Spring Boot, React Native, iOS, and Kotlin.",
      "Structured applications from the ground up — frontend and backend architecture, technology choices, and integration patterns.",
      "Guided the team in writing unit tests and automation coverage, improving code quality and release confidence.",
      "Mentored junior developers through technical guidance, code reviews, and day-to-day support.",
      "Coordinated development efforts across the team, resolving blockers and keeping milestones on track.",
    ],
    stack: ["Node.js", "React", "Django", "Spring Boot", "React Native", "iOS", "Kotlin"],
  },
  {
    slug: "simsaw-inc",
    company: "Simsaw Inc",
    role: "Full Stack Developer",
    location: "Mohali, India",
    startDate: "2016-07",
    endDate: "2017-08",
    summary:
      "Built full-stack applications across Angular, React, Django, Node.js, and Spring Boot, including real-time features and early AI/ML integrations.",
    bullets: [
      "Built and maintained full-stack applications using Angular, React, Django, Node.js, and Spring Boot with a focus on clean architecture.",
      "Developed responsive, interactive UIs in Angular and React across multiple application modules.",
      "Worked on real-time features using sockets for live communication and instant updates.",
      "Used NumPy and Pandas for data processing and analysis, and integrated AI/ML-based facial recognition into image workflows.",
      "Worked with AWS to deploy and maintain applications, contributing to deployment automation and pipeline improvements.",
    ],
    stack: ["Angular", "React", "Django", "Node.js", "Spring Boot", "AWS"],
  },
  {
    slug: "xcelance-web-solutions",
    company: "Xcelance Web Solutions",
    role: "Team Lead",
    location: "Mohali, India",
    startDate: "2016-01",
    endDate: "2016-03",
    summary:
      "Led a development team, focusing on workload prioritization and code review practices.",
    bullets: [
      "Led a development team, coordinating workload prioritization and delivery across ongoing projects.",
      "Ran code review practices to maintain quality and consistency across the codebase.",
    ],
    stack: [],
  },
  {
    slug: "ultrabyte-technologies",
    company: "UltraByte Technologies",
    role: "Team Lead",
    location: "Mohali, India",
    startDate: "2015-07",
    endDate: "2015-12",
    summary:
      "Led a small team building web UI features with a focus on application reliability.",
    bullets: [
      "Led a small development team building web UI features across active projects.",
      "Focused on application reliability, working to reduce defects and improve stability.",
    ],
    stack: [],
  },
  {
    slug: "cmc-ltd",
    company: "CMC LTD",
    role: "Project Manager",
    location: "India",
    startDate: "2014-08",
    endDate: "2015-06",
    summary:
      "Managed IT project delivery — planning, coordination, and stakeholder communication.",
    bullets: [
      "Managed IT project delivery timelines, team coordination, and stakeholder communication.",
    ],
    stack: [],
  },
  {
    slug: "netmax-technologies",
    company: "Netmax Technologies Pvt Ltd",
    role: "Application Developer",
    location: "India",
    startDate: "2011-05",
    endDate: "2014-07",
    summary:
      "Built Android/iOS and PHP/Java web applications, and coordinated intern training.",
    bullets: [
      "Application development in Android / iOS.",
      "Web-based applications in PHP / Java Spring / Struts.",
      "Co-ordinating with interns and training them.",
    ],
    stack: ["Android", "iOS", "PHP", "Java", "Spring", "Struts"],
  },
  {
    slug: "niit-technical-trainer",
    company: "NIIT",
    role: "Technical Trainer",
    location: "Patiala, India",
    startDate: "2009-02",
    endDate: "2011-05",
    summary:
      "Built Java desktop and web applications, and trained and coordinated with interns.",
    bullets: [
      "Building applications in Java for desktop and web.",
      "Co-ordinating with interns and training them.",
    ],
    stack: ["Java"],
  },
];
