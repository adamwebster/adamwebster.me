import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain static files in out/, so any web server or static host can serve it.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
