import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare Pages serves the app as a static export with no Next.js server.
  output: "export",
  images: {
    // Static exports do not include Next.js' runtime image optimizer.
    unoptimized: true,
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
