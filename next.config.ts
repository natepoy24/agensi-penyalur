import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: false, 
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb', // Menjaga agar upload foto artikel tidak error
    },
    inlineCss: true,
    optimizePackageImports: ['lucide-react'],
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
    minimumCacheTTL: 31536000,
    formats: ['image/webp'],
    imageSizes: [64, 128, 384],
    deviceSizes: [640, 1080],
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
      {
        source: '/Image/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async redirects() {
    const legacySlugRedirects: Array<[string, string]> = [
      ['/index', '/'],
      ['/index.html', '/'],
      ['/area/pik-1', '/area/pik'],
      ['/area/pik-2', '/area/pik'],
      ['/area/pik-avenue', '/area/pik'],
      ['/area/bsd', '/area/bsd-city'],
      ['/area/serpong', '/area/bsd-city'],
      // Konsolidasi artikel penyalur kerja resmi -> pillar guide
      ['/artikel/bagaimana-cara-mencari-penyalur-yang-benar', '/artikel/tips-mencari-agen-penyalur-kerja-yang-tepat-dan-terpercaya-di-jakarta'],
      ['/artikel/penyalur-tenaga-kerja-resmi', '/artikel/tips-mencari-agen-penyalur-kerja-yang-tepat-dan-terpercaya-di-jakarta'],
      ['/artikel/penyalurkerja-resmi', '/artikel/tips-mencari-agen-penyalur-kerja-yang-tepat-dan-terpercaya-di-jakarta'],
      ['/artikel/tips-aman-mencari-penyalur-tenaga-kerja-yang-resmi-dan-terpercaya', '/artikel/tips-mencari-agen-penyalur-kerja-yang-tepat-dan-terpercaya-di-jakarta'],
      // Konsolidasi profil perusahaan penempatan -> profil PT Jasa Mandiri
      ['/artikel/perusahaan-penempatan-kerja', '/artikel/pt-jasa-mandiri-perusahaan-penyalur-tenaga-kerja-art-baby-sitter-dan-perawat-lansia-terpercaya'],
      // Konsolidasi panduan ART/PRT -> pillar guide & layanan komersial
      ['/artikel/bagaimana-cara-mencari-pekerja-rumah-tangga-yang-benar', '/artikel/tips-mencari-pekerja-rumah-tangga-yang-tepat-dan-terpercaya'],
      ['/artikel/tip-mencari-art', '/artikel/tips-mencari-pekerja-rumah-tangga-yang-tepat-dan-terpercaya'],
      ['/artikel/tips-mencari-art-yang-aman', '/artikel/tips-mencari-pekerja-rumah-tangga-yang-tepat-dan-terpercaya'],
      ['/artikel/jasa-art', '/layanan/art'],
      ['/artikel/penyalur-art-terpercaya-di-jakarta', '/layanan/art'],
      ['/artikel/jasa-penyalur-art-profesional-dan-terpercaya-pt-jasa-mandiri', '/layanan/art'],
      // Konsolidasi panduan Baby Sitter & Perawat Lansia
      ['/artikel/bagaimana-cara-memcari-baby-sitter-yang-benar-dan-tepat', '/artikel/tips-mencari-baby-sitter-yang-tepat-dan-terpercaya'],
      ['/artikel/bagaimana-cara-mencari-perawat-lansia-yang-benar-dan-tepat', '/artikel/tips-mencari-perawat-lansia-yang-tepat-dan-terpercaya'],
      // Alihkan artikel lowongan blog ke halaman JobPosting utama
      ['/artikel/lowongan-kerja-babysitter-perawat-lansia-and-pekerja-rumah-tangga', '/lowongan-kerja'],
      ['/artikel/lowongan-kerja', '/lowongan-kerja'],
      ['/artikel/lowongan-kerja-resmi-baby-sitter', '/lowongan-kerja/lowongan-baby-sitter-live-in-jakarta'],
      ['/artikel/lowongan-kerja-resmi-perawat-lansia', '/lowongan-kerja/lowongan-perawat-lansia-live-in-jakarta'],
      ['/artikel/lowongan-kerja-resmi-prt-art', '/lowongan-kerja/lowongan-asisten-rumah-tangga-live-in-jakarta'],
      // Konsolidasi artikel UU PPRT -> panduan UU PPRT komprehensif
      ['/artikel/akhirnya-uu-pprt-di-sahkan', '/artikel/setelah-disahkan-uu-pprt'],
      ['/artikel/mengawal-uu-pprt', '/artikel/setelah-disahkan-uu-pprt'],
      ['/artikel/draf-ruu-lpprt', '/artikel/setelah-disahkan-uu-pprt'],
    ];

    return legacySlugRedirects.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
