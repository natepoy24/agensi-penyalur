import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: false, 
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb', // Menjaga agar upload foto artikel tidak error
    },
  },
  turbopack: {
    resolveAlias: {
      html2canvas: 'html2canvas-pro',
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      html2canvas: 'html2canvas-pro',
    };
    return config;
  },
  images: {
    unoptimized: true, // SOLUSI VERCEL 100%: Mematikan optimasi gambar
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'qhuayxqevvznebdrowax.supabase.co', 
        port: '',
        pathname: '/storage/v1/object/public/avatars/**', 
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/area/pik-1',
        destination: '/area/pik',
        permanent: true,
      },
      {
        source: '/area/pik-2',
        destination: '/area/pik',
        permanent: true,
      },
      {
        source: '/area/pik-avenue',
        destination: '/area/pik',
        permanent: true,
      },
      {
        source: '/area/bsd',
        destination: '/area/bsd-city',
        permanent: true,
      },
      {
        source: '/area/serpong',
        destination: '/area/bsd-city',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
