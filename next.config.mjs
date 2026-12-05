/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Pin the workspace root to THIS project so Next doesn't mis-detect a stray
  // lockfile in the home directory (C:\Users\hp\package-lock.json).
  outputFileTracingRoot: import.meta.dirname,
  // Privacy hardening: strip the x-powered-by header and do not expose source maps in prod.
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
