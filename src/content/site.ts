/**
 * Central site configuration. Edit this file to reconfigure global SEO
 * defaults, navigation, and social/contact links across the whole site.
 */

export const siteConfig = {
  name: "Malvinder Singh Dhawan",
  shortName: "Malvinder Singh",
  title:
    "Malvinder Singh Dhawan — Solution Architect | Principal Engineer | AI Enthusiast",
  titleTemplate: "%s — Malvinder Singh Dhawan",
  description:
    "Solution Architect and Principal Engineer with 15+ years building enterprise applications, distributed systems, and cloud-native platforms across Java, Python, Node.js, Go, Rust, React, Angular, and Next.js.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://malvindersingh.com",
  wordpressUrl:
    process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "https://blog.malvindersingh.com",
  locale: "en_US",
  keywords: [
    "Malvinder Singh Dhawan",
    "Solution Architect",
    "Principal Engineer",
    "Software Architect",
    "Full Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "Java",
    "Python",
    "AWS",
    "Microservices",
  ],
  author: {
    name: "Malvinder Singh Dhawan",
    email: "malvinderdhawan@outlook.com",
    location: "Chandigarh, India",
  },
  social: {
    github: "https://github.com/malvinder",
    linkedin: "https://linkedin.com/in/malvinder-singh-dhawan",
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Technologies", href: "/technologies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  resumeUrl: "/resume.pdf",
  profileImage: "/me.JPG" as string | null,
} as const;

export type SiteConfig = typeof siteConfig;
