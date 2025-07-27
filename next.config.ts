
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // The following is a workaround for a Next.js issue with Turbopack and Cloud Workstations.
  // This is required to make Next.js work with Turbopack in a Cloud Workstation.
  serverExternalPackages: ['@genkit-ai/googleai'],
};

export default nextConfig;
