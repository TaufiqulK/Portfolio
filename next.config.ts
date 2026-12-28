import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // React <ViewTransition> morphs between project cards and case studies.
    viewTransition: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // YouTube thumbnails for the films on /lens.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  poweredByHeader: false,
};

export default nextConfig;
