import { Avatar } from "@/components/ui/Avatar";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <div className="bg-mesh relative overflow-hidden">
      <Container className="flex flex-col items-center gap-8 py-24 text-center sm:py-32">
        <Reveal>
          <Avatar name={siteConfig.name} src={siteConfig.profileImage} size={128} glow />
        </Reveal>

        <Reveal delay={0.08}>
          <div>
            <p className="border-brand-200 bg-brand-50 text-brand-700 dark:border-brand-800 dark:bg-brand-950/60 dark:text-brand-300 mb-3 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
              Solution Architect | Principal Engineer | AI Enthusiast
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              <span className="text-gradient">{siteConfig.name}</span>
            </h1>
            <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-500">
              {siteConfig.author.location}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="max-w-2xl text-lg text-balance text-zinc-600 dark:text-zinc-400">
            15+ years designing, building, and scaling enterprise applications,
            distributed systems, and cloud-native platforms — from backend architecture to
            full-stack product delivery and AI-enabled features.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <LinkButton href="/projects">View Projects</LinkButton>
            <LinkButton href="/contact" variant="outline">
              Get in Touch
            </LinkButton>
            <LinkButton
              href={siteConfig.resumeUrl}
              variant="ghost"
              target="_blank"
              rel="noreferrer noopener"
            >
              Download Résumé
            </LinkButton>
          </div>
        </Reveal>
      </Container>
    </div>
  );
}
