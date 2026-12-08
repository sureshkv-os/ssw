import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  // Static export for GitHub Pages (no Node server at request time).
  output: "export",
  // Project page lives under https://sureshkv-os.github.io/ssw/ — only in prod
  // so local `next dev` stays at the root.
  basePath: isProd ? "/ssw" : "",
  // Emit /about/ -> about/index.html so GitHub Pages serves clean URLs.
  trailingSlash: true,
  images: {
    // GitHub Pages can't run the on-demand Image Optimization API, and
    // `unoptimized` drops the basePath from image URLs. A custom loader serves
    // the original files with the correct basePath prefix instead.
    loader: "custom",
    loaderFile: "./image-loader.ts",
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
