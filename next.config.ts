import type { NextConfig } from "next";

const wordpressUrl = new URL(
  process.env.NEXT_PUBLIC_WORDPRESS_URL ?? "https://blog.malvindersingh.com",
);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: wordpressUrl.protocol.replace(":", "") as "http" | "https",
        hostname: wordpressUrl.hostname,
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
