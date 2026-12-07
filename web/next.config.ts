import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone', // .next/standalone/server.js: a small folder to run in Docker
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ['127.0.0.1'], // dev only: let http://127.0.0.1 use HMR; without it every click is a full reload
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
