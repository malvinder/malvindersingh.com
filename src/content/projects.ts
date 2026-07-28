export interface ProjectEntry {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  stack: string[];
}

export const projects: ProjectEntry[] = [
  {
    slug: "gmc-clinics",
    title: "GMC Clinics",
    summary:
      "Appointment management platform with a Node.js/MongoDB API integrated into WordPress and native mobile clients.",
    description: [
      "Architected and implemented appointment management APIs in Node.js with MongoDB as the primary data store, enabling efficient scheduling and booking workflows.",
      "Integrated the services with WordPress and mobile clients for Android and iOS, and deployed the solution on AWS for scalable cloud-based operations.",
    ],
    stack: ["Node.js", "MongoDB", "AWS", "Android", "iOS"],
  },
  {
    slug: "hrms",
    title: "HRMS",
    summary:
      "End-to-end HRMS for a Forbes-listed company, streamlining employee administration across the organization.",
    description: [
      "Designed and delivered an end-to-end HRMS solution for a Forbes-listed company, streamlining employee administration and HR operations across the organization.",
      "Implemented the backend with Spring Boot, Hibernate, and MySQL, and developed the frontend in Angular. Automated deployments to improve consistency and reduce manual effort.",
    ],
    stack: ["Spring Boot", "Hibernate", "MySQL", "Angular"],
  },
  {
    slug: "witz",
    title: "Witz — Taxi Booking Application",
    summary:
      "Taxi booking platform handling booking flows, trip management, and operational data across web, admin, and mobile.",
    description: [
      "Witz was a taxi booking platform built to support both everyday ride-hailing and more complex commute use cases. I worked on the backend APIs and helped shape the core service layer using MongoDB and PostgreSQL, ensuring the system could reliably handle booking flows, trip management, user activity, and operational data.",
      "The customer-facing experience was built in React, while the admin panel was developed in Angular 2 to support operations, monitoring, and control workflows. I also contributed to the native Android and iOS applications.",
    ],
    stack: ["React", "Angular", "MongoDB", "PostgreSQL", "Android", "iOS"],
  },
  {
    slug: "waterleau",
    title: "Waterleau",
    summary:
      "Internal dam management tool with an editable Angular grid for employee logs, backed by scaled Django APIs.",
    description: [
      "This project was an internal dam management tool built as part of a broader HRMS platform. My work focused on improving the UI, scaling the backend APIs, and making the experience more usable for the people who relied on it day to day.",
      "A key part of the project was building an editable grid interface in Angular that allowed users to view employee logs — timestamps, locations, and other details — in a structured way. On the backend, built with Python Django, I worked on implementing and upscaling the APIs so the system could handle data cleanly and efficiently.",
    ],
    stack: ["Angular", "Django", "Python"],
  },
  {
    slug: "brew-broker",
    title: "Brew Broker",
    summary:
      "B2B platform for breweries with real-time chat, order management, and payments across web and mobile.",
    description: [
      "This project was a B2B platform built for breweries, with both mobile and web components, helping breweries connect with business customers — from product customization to order management and communication.",
      "I worked on the mobile application, where users could customize beer offerings, chat with clients, and manage orders including online payments. On the web platform (React + Node.js), I implemented and maintained real-time chat and in-app notifications using Socket.io.",
    ],
    stack: ["React", "Node.js", "Socket.io"],
  },
  {
    slug: "vialma",
    title: "Vialma",
    summary: "React Native app for music streaming, podcasts, and interactive quizzes.",
    description: [
      "Vialma was a React Native application built for music streaming, podcasts, and interactive quizzes. I worked on the mobile experience to make the app feel smooth and engaging across different content types.",
      "Users could stream music, listen to podcasts, create and manage their own playlists, and take part in quiz-style content within the same app.",
    ],
    stack: ["React Native"],
  },
  {
    slug: "rank-and-style",
    title: "Rank and Style",
    summary:
      "High-traffic Django API delivering personalized product recommendations with sub-200ms query times.",
    description: [
      'Developed a high-traffic Python Django backend for the "Top 10 Fashion Products" API targeting women\'s categories, delivering personalized recommendations to thousands of daily users while keeping query times under 200ms during traffic spikes.',
      "Integrated real-time Google ratings scraping and search enrichment via custom Python crawlers, leveraging Elasticsearch for fast filtering, relevance scoring, and faceted search. Dockerized the stack for dev-prod parity and wired up AWS CodePipeline for hands-off CI/CD, plus Redis caching to scale without breaking a sweat.",
      "Built the UI/UX in Angular, integrated the APIs, and scaled the frontend for faster loading and a pixel-perfect responsive design.",
    ],
    stack: ["Django", "Python", "Elasticsearch", "Docker", "AWS", "Redis", "Angular"],
  },
  {
    slug: "cuisine-crafters",
    title: "Cuisine Crafters",
    summary:
      "Full-stack booking platform that scaled from a monolith into microservices as usage grew.",
    description: [
      "Built a full-stack booking platform from the ground up — a Node.js/Express backend with MongoDB handling order management, appointment scheduling, and Stripe payments for seamless transactions.",
      "Started as a React micro-frontend setup for the client side, then extended to React Native for mobile bookings; later broke the backend into microservices to handle scaling as user volume exploded. Suggested a monorepo shift early on, letting the team reuse core API clients, auth flows, and Redux store logic across web and mobile without duplicating effort.",
    ],
    stack: ["Node.js", "Express", "MongoDB", "React", "React Native", "Redux"],
  },
  {
    slug: "clientshare",
    title: "Clientshare",
    summary:
      "B2B collaboration platform — a React app embedded inside a Laravel application.",
    description: [
      "Clientshare is a B2B collaboration platform built with a React app embedded inside a Laravel application, designed to help members from different organizations connect and fulfill operational requirements such as staff, raw materials, tools, and other business needs.",
      "My role focused on building and refining the React components, making the frontend more intuitive and responsive while ensuring it integrated cleanly with the existing Laravel-based backend workflows.",
    ],
    stack: ["React", "Laravel"],
  },
  {
    slug: "withdrawl",
    title: "Withdrawl — WordPress to Next.js Migration",
    summary:
      "Migrated ~35 content-heavy sites (including detox.net and recovery.org) from WordPress to Next.js while keeping WordPress as the content source of truth.",
    description: [
      "This project involved migrating a large set of websites from WordPress to Next.js while continuing to use WordPress as the source of truth for content and data. It was part of a broader portfolio of around 35 sites for a single client, American Addiction Centers, including properties such as detox.net and recovery.org.",
      "My role focused on rebuilding the frontend in Next.js, making the sites faster and easier to maintain while preserving the existing WordPress content workflow. A big part of the work was performance improvement — faster page loads, lazy-loaded images, and rendering optimizations across a large, consistent multi-site ecosystem.",
    ],
    stack: ["Next.js", "WordPress", "React"],
  },
  {
    slug: "bigrock",
    title: "Bigrock.in",
    summary:
      "AI-powered support chatbot for a major Indian domain and hosting provider, connected to real backend operations.",
    description: [
      "This project was for BigRock.in, a major domain and hosting provider in India. I worked on building an AI-powered chatbot using LLM integration to improve how users get support, trained on the site's knowledge base to answer common questions accurately.",
      "The AI wasn't limited to simple Q&A — it was connected to backend operations, letting users change plans, initiate backups, update DNS records, and handle related account or infrastructure actions through the same conversational interface.",
    ],
    stack: ["LLM Integration", "Node.js"],
  },
];
