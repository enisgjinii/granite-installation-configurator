import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "graniteinstallation.co.uk" },
    ],
  },
};

export default nextConfig;
