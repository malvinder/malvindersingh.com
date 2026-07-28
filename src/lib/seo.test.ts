import { breadcrumbJsonLd, buildMetadata, jsonLdScriptProps, personJsonLd } from "./seo";
import { siteConfig } from "@/content/site";

describe("buildMetadata", () => {
  it("falls back to site defaults when no overrides are given", () => {
    const metadata = buildMetadata();

    expect(metadata.description).toBe(siteConfig.description);
    expect(metadata.alternates?.canonical).toBe(`${siteConfig.url}/`);
    expect(metadata.robots).toEqual({ index: true, follow: true });
  });

  it("applies overrides for title, description, and path", () => {
    const metadata = buildMetadata({
      title: "Custom Title",
      description: "Custom description",
      path: "/about",
    });

    expect(metadata.title).toEqual({ absolute: "Custom Title" });
    expect(metadata.description).toBe("Custom description");
    expect(metadata.alternates?.canonical).toBe(`${siteConfig.url}/about`);
    expect(metadata.openGraph?.title).toBe("Custom Title");
  });

  it("marks noIndex pages as non-indexable", () => {
    const metadata = buildMetadata({ noIndex: true });
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });

  it("omits OG/Twitter images by default, deferring to file-convention opengraph-image routes", () => {
    const metadata = buildMetadata();
    expect(metadata.openGraph?.images).toBeUndefined();
    expect(metadata.twitter?.images).toBeUndefined();
  });

  it("includes OG/Twitter images when an explicit image is passed", () => {
    const metadata = buildMetadata({
      image: "https://blog.malvindersingh.com/cover.jpg",
    });
    expect(metadata.openGraph?.images).toEqual([
      {
        url: "https://blog.malvindersingh.com/cover.jpg",
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ]);
    expect(metadata.twitter?.images).toEqual([
      "https://blog.malvindersingh.com/cover.jpg",
    ]);
  });

  it("defaults to the website OG type when no article info is given", () => {
    // Next's public `Metadata['openGraph']` type doesn't expose the
    // per-`type` discriminated fields (e.g. `publishedTime`), even though
    // they're valid at runtime — cast to inspect the actual resolved shape.
    const openGraph = buildMetadata().openGraph as { type?: string };
    expect(openGraph.type).toBe("website");
  });

  it("emits article OG type with published time and author when article info is given", () => {
    const openGraph = buildMetadata({
      title: "Hello World",
      path: "/blog/hello-world",
      article: {
        publishedTime: "2026-01-15T10:00:00",
        authorName: "Malvinder Singh Dhawan",
      },
    }).openGraph as { type?: string; publishedTime?: string; authors?: string[] };

    expect(openGraph.type).toBe("article");
    expect(openGraph.publishedTime).toBe("2026-01-15T10:00:00");
    expect(openGraph.authors).toEqual(["Malvinder Singh Dhawan"]);
  });
});

describe("jsonLdScriptProps", () => {
  it("escapes closing tags to prevent script injection", () => {
    const props = jsonLdScriptProps({ name: "</script><script>alert(1)" });
    expect(props.type).toBe("application/ld+json");
    expect(props.dangerouslySetInnerHTML.__html).not.toContain("</script>");
    expect(props.dangerouslySetInnerHTML.__html).toContain("\\u003c");
  });
});

describe("personJsonLd", () => {
  it("includes the author name and social links", () => {
    const data = personJsonLd();
    expect(data["@type"]).toBe("Person");
    expect(data.name).toBe(siteConfig.author.name);
    expect(data.sameAs).toEqual(expect.arrayContaining(Object.values(siteConfig.social)));
  });
});

describe("breadcrumbJsonLd", () => {
  it("builds an ordered ListItem array with absolute URLs", () => {
    const data = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Technologies", path: "/technologies" },
      { name: "Backend", path: "/technologies/backend" },
    ]);

    expect(data.itemListElement).toHaveLength(3);
    expect(data.itemListElement[0]).toMatchObject({ position: 1, name: "Home" });
    expect(data.itemListElement[2].item).toBe(`${siteConfig.url}/technologies/backend`);
  });
});
