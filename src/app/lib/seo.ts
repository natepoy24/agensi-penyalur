import type { Metadata } from 'next';

export const SITE_URL = 'https://penyalurkerja.com';
export const DEFAULT_OG_IMAGE = {
  url: '/Image/og-banner.jpg',
  width: 1200,
  height: 630,
  alt: 'PT Jasa Mandiri Agency - Penyalur ART, Baby Sitter & Perawat Lansia',
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  images?: NonNullable<Metadata['openGraph']>['images'];
  type?: 'website' | 'article' | 'profile';
}

/**
 * Builds consistent Next.js Metadata for public pages without duplicating brand suffixes
 * or dropping Open Graph URL/images when overriding metadata fields.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogTitle,
  ogDescription,
  images,
  type = 'website',
}: PageMetadataOptions): Metadata {
  const canonicalUrl = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const resolvedImages = images ?? [DEFAULT_OG_IMAGE];

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: canonicalUrl,
      siteName: 'Jasa Mandiri Agency',
      locale: 'id_ID',
      type,
      images: resolvedImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      images: Array.isArray(resolvedImages)
        ? resolvedImages.map((img) => (typeof img === 'string' ? img : img instanceof URL ? img.toString() : img.url))
        : ['/Image/og-banner.jpg'],
    },
  };
}
