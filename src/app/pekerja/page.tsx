// src/app/pekerja/page.tsx
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { buildPageMetadata } from '@/app/lib/seo';
import { type PekerjaProps } from '@/components/crudpekerja/PekerjaCard';
import { createPublicClient } from '@/utils/supabase/public';
import PekerjaCatalogClient, { PekerjaGridShell } from '@/components/crudpekerja/PekerjaCatalogClient';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import FaqAccordion from '@/components/layout/FaqAccordion';

export const metadata: Metadata = buildPageMetadata({
  title: 'Stok Pekerja Ready (ART, Baby Sitter, Lansia)',
  description: 'Lihat daftar pekerja rumah tangga, baby sitter, dan perawat lansia yang siap kerja hari ini. Foto lengkap, identitas jelas, dan bergaransi.',
  path: '/pekerja',
});

// Cache statis via ISR 24 jam (diperbarui instan lewat revalidatePath('/pekerja') saat admin mengubah data)
export const revalidate = 86400;

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Apakah data pekerja di halaman ini selalu terbaru?",
    answer: "Ya, kami memperbarui status ketersediaan pekerja secara real-time. Pekerja dengan status 'Tersedia' siap untuk proses penempatan.",
  },
  {
    question: "Bagaimana cara saya memulai proses wawancara dengan calon pekerja?",
    answer: "Setelah menemukan kandidat yang Anda minati, silakan hubungi kami melalui WhatsApp dengan menyebutkan kode atau nama pekerja. Tim kami akan segera mengatur jadwal wawancara untuk Anda.",
  },
];

export default async function PekerjaPage() {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from('pekerja')
    .select('id, nama, slug, kategori, status, fotoUrl, pengalaman, lokasi, gaji, suku')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching pekerja:', error);
  }

  const daftarPekerja = (data ?? []) as PekerjaProps[];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqData.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="pt-16 pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Breadcrumbs
              crumbs={[
                { name: 'Beranda', path: '/' },
                { name: 'Pekerja', path: '/pekerja' },
              ]}
            />
            <h1 className="text-4xl md:text-5xl mt-8 font-black text-slate-900 tracking-tight leading-tight">
              Tenaga Kerja Profesional Kami<br className="hidden md:block"/> Yang Siap Kerja
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
              Temukan partner terpercaya untuk membantu kebutuhan keluarga Anda hari ini.
            </p>
          </div>

          <Suspense
            fallback={
              <div className="space-y-12">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 h-24" />
                <PekerjaGridShell workers={daftarPekerja.slice(0, 8)} />
              </div>
            }
          >
            <PekerjaCatalogClient workers={daftarPekerja} />
          </Suspense>

          <div className="mt-24 max-w-4xl mx-auto">
            <FaqAccordion faqData={faqData} />
          </div>
        </div>
      </div>
    </div>
  );
}
