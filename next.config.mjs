/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Privacy hardening: strip the x-powered-by header and do not expose source maps in prod.
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
};

export default nextConfig;
