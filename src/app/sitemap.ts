// src/app/sitemap.ts
import { MetadataRoute } from 'next';
import slugify from 'slugify';
import { createPublicClient } from '@/utils/supabase/public';
import { TARGET_AREA_KEYS } from './area/[kota]/areaData';

const STATIC_LAST_MODIFIED = new Date('2026-12-11T00:00:00Z');

export const revalidate = 3600;

const DEFAULT_LOWONGAN_SLUGS = [
  'lowongan-baby-sitter-live-in-jakarta',
  'lowongan-asisten-rumah-tangga-live-in-jakarta',
  'lowongan-perawat-lansia-live-in-jakarta',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://penyalurkerja.com';
  const supabase = createPublicClient();

  // 1. Ambil data pekerja (Dinamis dari DB)
  const { data: pekerja, error: pekerjaError } = await supabase
    .from('pekerja')
    .select('kategori, slug, created_at');

  let pekerjaUrls: MetadataRoute.Sitemap = [];
  if (!pekerjaError && pekerja) {
    pekerjaUrls = pekerja.map((p) => {
      const kategoriSlug = slugify(p.kategori, { lower: true, strict: true });
      return {
        url: `${baseUrl}/pekerja/${kategoriSlug}/${p.slug}`,
        lastModified: new Date(p.created_at ?? STATIC_LAST_MODIFIED),
        changeFrequency: 'weekly',
        priority: 0.8,
      };
    });
  }

  // 2. Ambil data artikel (Dinamis dari DB)
  const { data: artikel, error: artikelError } = await supabase
    .from('artikel')
    .select('slug, published_at, created_at')
    .eq('kategori', true)
    .order('published_at', { ascending: false });

  let artikelUrls: MetadataRoute.Sitemap = [];
  if (!artikelError && artikel) {
    artikelUrls = artikel.map((a) => ({
      url: `${baseUrl}/artikel/${a.slug}`,
      lastModified: new Date(a.published_at || a.created_at || STATIC_LAST_MODIFIED),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
  }
  const latestArticleModified =
    artikelUrls.length > 0 && artikelUrls[0].lastModified
      ? new Date(artikelUrls[0].lastModified)
      : STATIC_LAST_MODIFIED;

  // 3. Ambil data lowongan_kerja (Mendukung lowongan 'Buka' & 'Tutup' untuk perayapan Google)
  const { data: lowongan, error: lowonganError } = await supabase
    .from('lowongan_kerja')
    .select('slug, updated_at, date_posted, is_evergreen, status');

  let lowonganUrls: MetadataRoute.Sitemap = [];
  if (!lowonganError && lowongan && lowongan.length > 0) {
    lowonganUrls = lowongan.map((l) => {
      const dateVal = l.updated_at || l.date_posted;
      const validLastModified = dateVal ? new Date(dateVal) : STATIC_LAST_MODIFIED;
      return {
        url: `${baseUrl}/lowongan-kerja/${l.slug}`,
        lastModified: validLastModified,
        changeFrequency: 'weekly',
        priority: 0.8,
      };
    });
  } else {
    lowonganUrls = DEFAULT_LOWONGAN_SLUGS.map((slug) => ({
      url: `${baseUrl}/lowongan-kerja/${slug}`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    }));
  }

  // 4. Generate URL Area dari sumber kebenaran tunggal AREA_PROFILES (29 area unik)
  const areaUrls: MetadataRoute.Sitemap = TARGET_AREA_KEYS.map((slug) => ({
    url: `${baseUrl}/area/${slug}`,
    lastModified: STATIC_LAST_MODIFIED,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // 5. Halaman Statis Utama
  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/tentang`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/layanan`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/pekerja`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'daily', priority: 0.9 },
    { url: `${baseUrl}/artikel`, lastModified: latestArticleModified, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/kontak`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${baseUrl}/layanan/art`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/layanan/baby-sitter`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/layanan/perawat-lansia`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/lowongan-kerja`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/syarat-ketentuan`, lastModified: STATIC_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.7 },
  ];

  return [...staticUrls, ...areaUrls, ...pekerjaUrls, ...artikelUrls, ...lowonganUrls];
}
