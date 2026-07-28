import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Get in touch about roles, projects, or anything else.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container as="section" className="py-16 sm:py-24">
      <Reveal>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          <span className="text-gradient">Contact</span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
          Have a role, project, or question in mind? Send a message below, or email me
          directly at{" "}
          <a
            href={`mailto:${siteConfig.author.email}`}
            className="font-medium underline underline-offset-4"
          >
            {siteConfig.author.email}
          </a>
          .
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-10">
          <ContactForm />
        </div>
      </Reveal>
    </Container>
  );
}
