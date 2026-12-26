import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        pathname: "/**",
      },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
  htmlLimitedBots: /.*/,
  async redirects() {
    return [
      {
        source: "/collections/boys",
        destination: "/collections/kids-thobes",
        permanent: true,
      },
      {
        source: "/collections/premium",
        destination: "/collections/premium-thobes",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
