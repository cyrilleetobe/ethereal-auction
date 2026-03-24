import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-ignore - added to fix cross-origin block on dev server
  allowedDevOrigins: ['26.43.27.116'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
      }
    ],
  },
};

export default nextConfig;
