import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  basePath: '/engr-jopeltaneco-sde-devops',
  assetPrefix: '/engr-jopeltaneco-sde-devops',
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
