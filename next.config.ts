import type { NextConfig } from 'next';
const pages = process.env.GITHUB_PAGES === 'true';
const config: NextConfig = {
  ...(pages ? { output: 'export', basePath: process.env.PAGES_BASE_PATH || '', trailingSlash: true } : {}),
  images: { unoptimized: true },
};
export default config;
