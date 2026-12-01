import type { NextConfig } from "next";

// Static export so the site can be hosted on GitHub Pages (no Node server).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
