import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone', // .next/standalone/server.js: a small folder to run in Docker
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ['127.0.0.1'], // dev only: let http://127.0.0.1 use HMR; without it every click is a full reload
  // Share images: Vercel's CDN serves a copy (refreshed in the background every minute),
  // so WhatsApp gets the image at once instead of waiting for a cold function.
  async headers() {
    return [{ source: '/events/:id/opengraph-image', headers: [{ key: 'Vercel-CDN-Cache-Control', value: 'max-age=60, stale-while-revalidate=86400' }] }];
  },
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
