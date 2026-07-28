import { ImageResponse } from "next/og";
import { getPostBySlug } from "@/lib/wordpress";
import { siteConfig } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  const title = post?.title ?? "Blog";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "80px",
        background: "linear-gradient(135deg, #18181b 0%, #27272a 100%)",
        color: "#fafafa",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ fontSize: 28, color: "#a1a1aa", display: "flex" }}>
        {siteConfig.name} — Blog
      </div>
      <div style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.2, display: "flex" }}>
        {title}
      </div>
    </div>,
    { ...size },
  );
}
