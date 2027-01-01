import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used for app screenshots, where text inside the screen must stay crisp.
    qualities: [75, 90],
  },
};

export default nextConfig;
