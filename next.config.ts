import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Placeholder skeleton: product imagery comes from the API seed (Unsplash).
  // Remote patterns are tightened when the upload provider is chosen.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
