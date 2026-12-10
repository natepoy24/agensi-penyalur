// src/app/artikel/page.tsx
import { createPublicClient } from "@/utils/supabase/public";
import Link from "next/link";
import { Metadata } from "next";
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import FaqAccordion from '@/components/layout/FaqAccordion';
import ArtikelListClient from '@/components/artikel/ArtikelListClient';
import { buildPageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Panduan ART, Baby Sitter & Lansia",
  description: "Temukan tips pengasuhan anak, panduan asisten rumah tangga (ART), dan edukasi cara tepat mengelola pekerja domestik. Dibawakan langsung oleh ahlinya.",
  path: "/artikel",
});

// Memastikan data artikel tetap segar tanpa membebani ISR/Function setiap menit
export const revalidate = 3600; 

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Seberapa sering artikel baru diterbitkan?",
    answer: "Kami berusaha untuk menerbitkan artikel baru secara berkala, membahas tips, berita, dan wawasan terbaru seputar dunia kerja domestik dan pengasuhan anak.",
  },
  {
    question: "Bisakah saya menyarankan topik untuk artikel selanjutnya?",
    answer: "Tentu saja! Kami sangat menghargai masukan dari pembaca. Silakan kirimkan saran topik Anda melalui halaman kontak kami, dan tim redaksi kami akan mempertimbangkannya.",
  },
];

export default async function ArtikelDaftarPage() {
  const supabase = createPublicClient();

  // Hanya ambil artikel yang sudah ter-publish (kategori = true)
  const { data: articles } = await supabase
    .from("artikel")
    .select("id, judul, slug, gambar_url, published_at, views, tags")
    .eq("kategori", true) 
    .order("published_at", { ascending: false });

  // Buat skema FAQ secara manual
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

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "url": "https://penyalurkerja.com/artikel",
    "name": "Edukasi Jasa Mandiri",
    "description": "Pusat informasi seputar pengasuhan anak, tips asisten rumah tangga, dan perawatan lansia."
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <div className="pt-16 pb-24 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <Breadcrumbs 
              crumbs={[
                { name: 'Beranda', path: '/' },
                { name: 'Artikel', path: '/artikel' },
              ]}
            />
            <h1 className="text-4xl md:text-5xl mt-8 font-black text-slate-900 tracking-tight leading-tight">
              Pusat Informasi & <span className="text-emerald-600">Edukasi</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-light leading-relaxed">
              Temukan tips, panduan, dan berita terbaru seputar layanan asisten rumah tangga, baby sitter, dan perawat lansia.
            </p>

            {/* Silo Internal Linking untuk Topical Authority */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link href="/layanan/baby-sitter" className="px-6 py-3 rounded-full border-2 border-emerald-100 bg-emerald-50 text-emerald-800 font-bold hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition shadow-sm">
                Tanya Baby Sitter
              </Link>
              <Link href="/layanan/art" className="px-6 py-3 rounded-full border-2 border-blue-100 bg-blue-50 text-blue-800 font-bold hover:bg-blue-600 hover:border-blue-600 hover:text-white transition shadow-sm">
                Butuh ART (Pembantu)
              </Link>
              <Link href="/layanan/perawat-lansia" className="px-6 py-3 rounded-full border-2 border-purple-100 bg-purple-50 text-purple-800 font-bold hover:bg-purple-600 hover:border-purple-600 hover:text-white transition shadow-sm">
                Cari Perawat Lansia
              </Link>
            </div>
          </div>

          <ArtikelListClient articles={articles ?? []} />

          {/* FAQ Section */}
          <div className="max-w-4xl mx-auto">
            <FaqAccordion faqData={faqData} />
          </div>

        </div>
      </div>
    </div>
  );
}
