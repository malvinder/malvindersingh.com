import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
  keywords?: string[];
  /** Set for content pages (blog posts) to emit Open Graph "article" metadata instead of "website". */
  article?: {
    publishedTime: string;
    authorName?: string;
  };
}

/**
 * Builds a page's Metadata object from siteConfig defaults. Pass only the
 * fields that differ from the site default; everything else falls back
 * sensibly. Centralizing this means SEO can be reconfigured for the whole
 * site from src/content/site.ts, or per-page by passing overrides here.
 *
 * OG/Twitter images are intentionally omitted unless `image` is passed
 * explicitly — Next's file-convention `opengraph-image.tsx` (root, and
 * per-route overrides like app/blog/[slug]/opengraph-image.tsx) already
 * generates and attaches the right image tags automatically, so setting a
 * static fallback URL here would conflict with or duplicate those.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image,
  noIndex = false,
  keywords,
  article,
}: BuildMetadataOptions = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const resolvedTitle = title ?? siteConfig.title;

  return {
    metadataBase: new URL(siteConfig.url),
    title: title ? { absolute: title } : undefined,
    description,
    keywords: keywords ?? [...siteConfig.keywords],
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: article
      ? {
          type: "article",
          url,
          title: resolvedTitle,
          description,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
          publishedTime: article.publishedTime,
          authors: article.authorName ? [article.authorName] : undefined,
          ...(image && {
            images: [{ url: image, width: 1200, height: 630, alt: resolvedTitle }],
          }),
        }
      : {
          type: "website",
          url,
          title: resolvedTitle,
          description,
          siteName: siteConfig.name,
          locale: siteConfig.locale,
          ...(image && {
            images: [{ url: image, width: 1200, height: 630, alt: resolvedTitle }],
          }),
        },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      ...(image && { images: [image] }),
    },
  };
}

/** Escapes `<` so JSON-LD can't break out of the surrounding <script> tag. */
export function jsonLdScriptProps(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: {
      __html: JSON.stringify(data).replace(/</g, "\\u003c"),
    },
  } as const;
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.url,
    email: siteConfig.author.email,
    jobTitle: "Solution Architect | Principal Engineer | AI Enthusiast",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.author.location,
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteConfig.url).toString(),
    })),
  };
}
