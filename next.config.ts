import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  basePath: process.env.NODE_ENV === 'production' ? '/pplx-cli-landing' : '',
  assetPrefix: process.env.NODE_ENV === 'production' ? '/pplx-cli-landing/' : ''
};

export default nextConfig;
