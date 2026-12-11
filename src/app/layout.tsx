import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Toaster } from 'react-hot-toast';
import { SpeedInsights } from "@vercel/speed-insights/next";
import NotificationHandler from '@/components/layout/NotificationHandler';
import NavigationLoader from '@/components/layout/NavigationLoader';
import DisableNumberInputScroll from '@/components/layout/DisableNumberInputScroll';
import GoogleAnalytics from '@/components/layout/GoogleAnalytics';
import { Analytics } from "@vercel/analytics/next"
import dynamic from 'next/dynamic';

// OPTIMASI PERFORMA: Load Floating Button hanya di client side (Lazy Load)
const FloatingWhatsApp = dynamic(() => import('@/components/layout/FloatingWhatsApp'));

// Optimasi Font: Swap agar teks muncul duluan sebelum font load
const inter = Inter({ subsets: ['latin'], display: 'swap' });

// URL PRODUKSI (Hardcode ini untuk membunuh domain hantu)
const SITE_URL = 'https://penyalurkerja.com';

export const metadata: Metadata = {
  // PENTING: Set Base URL agar semua gambar/link relative jadi absolute
  metadataBase: new URL(SITE_URL),
  
  title: {
    template: '%s | Jasa Mandiri',
    default: 'Jasa Mandiri - Penyalur ART, Baby Sitter & Perawat Lansia',
  },
  description: 'Jasa Mandiri Agency adalah perusahaan resmi penyalur tenaga kerja babysitter, asisten rumah tangga, dan perawat lansia bergaransi di Jakarta.',
  keywords: ['penyalur art', 'yayasan baby sitter', 'penyalur baby sitter', 'jasa perawat lansia', 'agen pembantu rumah tangga', 'penyalur pembantu', 'home care jakarta', 'lowongan kerja art'],
  
  // Canonical root eksplisit agar Next.js tidak menghasilkan /index
  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Jasa Mandiri Agency - Penyalur ART & Baby Sitter Resmi',
    description: 'Yayasan penyalur resmi, terpercaya, dan bergaransi di Jakarta. Tersedia ribuan pekerja siap kerja.',
    url: SITE_URL,
    siteName: 'Jasa Mandiri Agency',
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: '/Image/og-banner.jpg', // Next.js akan menggabungkan ini dengan metadataBase
        width: 1200,
        height: 630,
        alt: 'PT Jasa Mandiri Agency - Penyalur ART, Baby Sitter & Perawat Lansia',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jasa Mandiri Agency - Penyalur Tenaga Kerja',
    description: 'Solusi pencarian ART dan Baby Sitter terpercaya di Jakarta.',
    images: ['/Image/og-banner.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

// Daftar entitas resmi lintas platform untuk two-way entity verification
const ENTITY_SAME_AS = [
  "https://www.pekerjarumahtangga.com",
  "https://www.facebook.com/jasa.mandiri.penyalurkerja",
  "https://www.instagram.com/cvjasamandiri/",
  "https://www.tiktok.com/@baby.sitterku",
  "https://wa.me/628818009992",
  "https://maps.app.goo.gl/z5f5F93TwLPZJA7n7",
  "https://share.google/SNQ9FyR6mSwDb2cYr",
];

// Schema Global (Sudah dimodifikasi agar connect ke Maps, sister domain & Product)
const orgSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://penyalurkerja.com/#organization", // KTP untuk dipanggil Schema Product
      "name": "PT Jasa Mandiri Agency",
      "legalName": "PT Jasa Mandiri Agency",
      "alternateName": ["Jasa Mandiri Agency", "PenyalurKerja.com", "PekerjaRumahTangga.com"],
      "url": "https://penyalurkerja.com",
      "logo": "https://penyalurkerja.com/Image/Logo-jm.png",
      "image": "https://penyalurkerja.com/Image/og-banner.jpg",
      "description": "PT Jasa Mandiri Agency adalah perusahaan resmi penyalur tenaga kerja babysitter, asisten rumah tangga, dan perawat lansia sejak tahun 2010.",
      "foundingDate": "2010",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jl. Gunung Balong III No. 78, RT.11/RW.04, Lebak Bulus, Cilandak",
        "addressLocality": "Jakarta Selatan",
        "addressRegion": "DKI Jakarta",
        "postalCode": "12440",
        "addressCountry": "ID"
      },
      "telephone": "+628818009992",
      "email": "info@penyalurkerja.com",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+628818009992",
          "contactType": "customer service",
          "areaServed": "ID",
          "availableLanguage": "Indonesian"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+6285111399962",
          "contactType": "customer support",
          "email": "info@pekerjarumahtangga.com",
          "areaServed": "ID",
          "availableLanguage": "Indonesian"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+6282122415552",
          "contactType": "customer service",
          "areaServed": "ID",
          "availableLanguage": "Indonesian"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+6281323337872",
          "contactType": "customer service",
          "areaServed": "ID",
          "availableLanguage": "Indonesian"
        }
      ],
      "sameAs": ENTITY_SAME_AS
    },
    {
      "@type": "EmploymentAgency",
      "@id": "https://penyalurkerja.com/#local",
      "parentOrganization": {
         "@id": "https://penyalurkerja.com/#organization"
      },
      "name": "PT Jasa Mandiri Agency",
      "image": "https://penyalurkerja.com/Image/og-banner.jpg",
      "priceRange": "Rp 2.200.000 - Rp 5.500.000",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Jl. Gunung Balong III No. 78, RT.11/RW.04, Lebak Bulus, Cilandak",
        "addressLocality": "Jakarta Selatan",
        "addressRegion": "DKI Jakarta",
        "postalCode": "12440",
        "addressCountry": "ID"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -6.3060224,
        "longitude": 106.7835775
      },
      "telephone": "+628818009992",
      "email": "info@penyalurkerja.com",
      "openingHours": "Mo-Su 07:00-22:00",
      "url": "https://penyalurkerja.com",
      "hasMap": "https://maps.app.goo.gl/z5f5F93TwLPZJA7n7",
      "sameAs": ENTITY_SAME_AS
    },
    {
      "@type": "WebSite",
      "@id": "https://penyalurkerja.com/#website",
      "url": "https://penyalurkerja.com",
      "name": "Penyalur Kerja Resmi | PT Jasa Mandiri Agency",
      "publisher": {
        "@id": "https://penyalurkerja.com/#organization"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // KITA HAPUS LOGIKA CANONICAL MANUAL DISINI
  // Karena sudah di-handle oleh export metadata di atas dengan lebih aman.

  return (
    <html lang="id">
      {/* Tambahkan padding-bottom (pb-24) agar konten paling bawah tidak tertutup floating button di mobile */}
      <body className={`${inter.className} pb-24 md:pb-0`}>
        {/* Schema JSON-LD Global */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} // Minify JSON
        />
        
        <GoogleAnalytics />
        <Analytics/>
        
        <Toaster
          position="top-center"
          containerStyle={{ zIndex: 99999 }}
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '14px',
              background: '#0f172a',
              color: '#ffffff',
              fontSize: '14px',
              fontWeight: '600',
              padding: '12px 20px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.2)',
            },
            success: {
              iconTheme: {
                primary: '#10b981',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
        <DisableNumberInputScroll />
        <Suspense fallback={null}>
          <NavigationLoader />
          <NotificationHandler />
        </Suspense>
        <Header />
        
        <main className="min-h-screen">
            {children}
        </main>
        
        <FloatingWhatsApp phoneNumber="628818009992" />
        <Footer />
        <SpeedInsights sampleRate={0.2} />
      </body>
    </html>
  );
}