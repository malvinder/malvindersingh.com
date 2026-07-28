import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/content/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-zinc-200 dark:border-zinc-800">
      <div className="via-brand-500/60 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent" />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-50">
            {siteConfig.name}
          </p>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            &copy; {year} — Built with Love and Experience.
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="hover:text-brand-600 dark:hover:text-brand-400 text-zinc-500 transition-colors dark:text-zinc-400"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="hover:text-brand-600 dark:hover:text-brand-400 text-zinc-500 transition-colors dark:text-zinc-400"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
          <a
            href={`mailto:${siteConfig.author.email}`}
            aria-label="Email"
            className="hover:text-brand-600 dark:hover:text-brand-400 text-zinc-500 transition-colors dark:text-zinc-400"
          >
            <Mail aria-hidden className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
