import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone', // .next/standalone/server.js: a small folder to run in Docker
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { authInterrupts: true }, // lets us call forbidden() and unauthorized()
  images: {
    // next/image only optimizes images from hosts listed here
    remotePatterns: [{ protocol: 'https', hostname: 'picsum.photos' }],
  },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
};

export default nextConfig;
