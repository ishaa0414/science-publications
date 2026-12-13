import type { NextConfig } from "next";

const ONE_WEEK = 60 * 60 * 24 * 7;

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Optimised images are cached for a month instead of the 60 second default.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async headers() {
    return [
      {
        // Site images: cache in the browser for a week, revalidate in the background.
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: `public, max-age=${ONE_WEEK}, stale-while-revalidate=86400`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
