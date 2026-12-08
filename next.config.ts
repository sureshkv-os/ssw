import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages, served at the root of the custom domain
  // https://shanthisofaworks.com (no basePath).
  output: "export",
  // Emit /about/ -> about/index.html so GitHub Pages serves clean URLs.
  trailingSlash: true,
  images: {
    // GitHub Pages can't run the on-demand Image Optimization API; images are
    // pre-sized WebP, so serve them as-is.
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
