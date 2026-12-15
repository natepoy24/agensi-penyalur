// src/app/page.tsx
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ShieldCheck, UserRoundCheck, FileText, Award, LifeBuoy, Building, Star, MapPin, BookOpen, ArrowRight } from 'lucide-react';
import FaqAccordion from '@/components/layout/FaqAccordion';
import FeaturedWorkers from '@/components/crudpekerja/FeaturedWorkers';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import { createPublicClient } from '@/utils/supabase/public';
import { type PekerjaProps } from '@/components/crudpekerja/PekerjaCard';
import { buildPageMetadata } from '@/app/lib/seo';
import { isOptimizableImageUrl } from '@/utils/image';

export const revalidate = 3600;

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: 'Jasa Mandiri - Penyalur ART, Baby Sitter & Perawat Lansia',
    description:
      'Jasa Mandiri Agency adalah perusahaan resmi penyalur tenaga kerja babysitter, asisten rumah tangga, dan perawat lansia bergaransi di Jakarta.',
    path: '/',
    ogTitle: 'Jasa Mandiri Agency - Penyalur ART & Baby Sitter Resmi',
    ogDescription:
      'Yayasan penyalur resmi, terpercaya, dan bergaransi di Jakarta. Tersedia pekerja siap kerja.',
  }),
  title: {
    absolute: 'Jasa Mandiri - Penyalur ART, Baby Sitter & Perawat Lansia',
  },
};

interface FAQItem {
  question: string;
  answer: string;
}

const features = [
  { icon: <ShieldCheck />, title: "Terverifikasi & Terpercaya", text: "Setiap pekerja telah melalui proses seleksi dan verifikasi latar belakang yang ketat." },
  { icon: <UserRoundCheck />, title: "Profesional & Terlatih", text: "Kami memastikan setiap pekerja memiliki keterampilan dan etos kerja yang tinggi." },
  { icon: <FileText />, title: "Proses Cepat & Mudah", text: "Kami bantu Anda menemukan kandidat yang tepat dengan proses yang efisien dan transparan." },
  { icon: <Award />, title: "Garansi Penempatan", text: "Kami memberikan garansi penggantian pekerja jika dirasa kurang cocok." },
  { icon: <LifeBuoy />, title: "Dukungan Penuh", text: "Tim kami siap memberikan dukungan dan mediasi selama masa kontrak kerja." },
  { icon: <Building />, title: "Legalitas Jelas", text: "Sebagai Perusahaan resmi, kami beroperasi di bawah naungan hukum yang jelas." },
];

const faqData: FAQItem[] = [
  {
    question: "Bagaimana proses seleksi pekerja di Jasa mandiri?",
    answer: "Setiap calon pekerja kami melalui proses seleksi yang sangat ketat, meliputi verifikasi identitas (KTP, KK), wawancara mendalam, uji kompetensi (kecuali ART), serta pengecekan latar belakang untuk memastikan mereka dapat dipercaya."
  },
  {
    question: "Berapa lama waktu yang dibutuhkan untuk mendapatkan pekerja?",
    answer: "Jika anda memilih pekerja dengan kategori 'Tersedia', kami bisa antarkan langsung hari ini. Jika butuh kriteria khusus, estimasi 1-7 hari kerja tergantung ketersediaan kandidat."
  },
  {
    question: "Apa yang terjadi jika saya tidak cocok dengan pekerja?",
    answer: "Kami memberikan garansi penggantian pekerja. Anda memiliki hak penggantian (jumlah tergantung kontrak) dalam periode garansi tanpa biaya admin tambahan."
  },
];

export default async function HomePage() {
  const supabase = createPublicClient();
  const [{ data: initialWorkersData }, { data: latestArticles }] = await Promise.all([
    supabase
      .from('pekerja')
      .select('*')
      .eq('status', 'Tersedia')
      .limit(6),
    supabase
      .from('artikel')
      .select('id, judul, slug, gambar_url, published_at, tags')
      .eq('kategori', true)
      .order('published_at', { ascending: false })
      .limit(3),
  ]);
  const initialWorkers = (initialWorkersData ?? []) as PekerjaProps[];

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
    <div className="container mx-auto px-6 py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Breadcrumbs crumbs={[{ name: 'Beranda', path: '/' }]} />

      {/* Hero Section */}
      <section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Penyalur ART, Baby Sitter, & Perawat Lansia Terpercaya
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto md:mx-0">
              Jasa Mandiri menyediakan pekerja rumah tangga, baby sitter, dan perawat lansia
              yang terverifikasi, terlatih, dan profesional untuk wilayah Jakarta dan sekitarnya.
            </p>
            <Link
              href="/pekerja"
              className="mt-8 inline-block bg-emerald-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-emerald-800 transition"
            >
              Lihat Daftar Pekerja
            </Link>
          </div>
          <div className="hidden md:block">
            <Image
              src="/Image/hero-image.webp"
              alt="Seorang baby sitter profesional dari Jasa Mandiri sedang mendampingi anak-anak"
              width={1035}
              height={578}
              sizes="(min-width: 1280px) 600px, (min-width: 768px) 46vw, 1px"
              className="rounded-xl shadow-2xl object-cover h-full w-full max-h-[500px]"
              priority
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* Pengenalan */}
      <section className="mt-20 max-w-4xl mx-auto text-left md:text-center bg-white p-8 rounded-xl shadow-lg border border-slate-100">
        <h2 className="text-3xl font-bold text-gray-800">
          Yayasan Penyalur Pekerja Rumah Tangga Resmi di Jakarta
        </h2>
        <p className="mt-4 text-gray-600 leading-relaxed">
          Selamat datang di <strong>Jasa Mandiri</strong>, sebuah{" "}
          <Link href="/tentang" className="text-blue-600 hover:underline font-semibold">yayasan penyalur pekerja rumah tangga (ART)</Link>{" "}
          terkemuka. Kami juga berperan sebagai{" "}
          <Link href="/layanan" className="text-blue-600 hover:underline font-semibold">agensi baby sitter profesional</Link>{" "}
          dan penyedia{" "}
          <Link href="/layanan/perawat-lansia" className="text-blue-600 hover:underline font-semibold">jasa perawat lansia (home care)</Link>{" "}
          yang andal dan berpengalaman.
        </p>
      </section>

      {/* Keunggulan */}
      <section className="mt-32 cv-auto">
        <div className="text-center">
          <h2 className="text-4xl font-display font-bold text-on-surface">Mengapa Memilih PT Jasa Mandiri?</h2>
          <p className="mt-4 text-xl text-on-surface-variant max-w-2xl mx-auto">Dedikasi kami adalah memberikan yang terbaik untuk ketenangan keluarga Anda.</p>
        </div>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center group">
              <div className="inline-block p-4 bg-emerald-50 rounded-full">
                <div className="h-8 w-8 text-emerald-600 flex items-center justify-center">{feature.icon}</div>
              </div>
              <h3 className="text-xl font-display font-bold text-on-surface">{feature.title}</h3>
              <p className="mt-4 text-on-surface-variant leading-relaxed">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kandidat Unggulan */}
      <FeaturedWorkers initialWorkers={initialWorkers} />

      {/* --- KEAMANAN & LEGALITAS (E-E-A-T SEO) --- */}
      <section className="mt-20 max-w-5xl mx-auto bg-emerald-50 rounded-2xl p-8 md:p-12 border border-emerald-100 cv-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold text-emerald-900 mb-6">Legalitas Resmi & Screening Pekerja yang Ketat</h2>
            <p className="text-slate-700 leading-relaxed mb-4">
              Sebagai Perusahaan penyalur tenaga kerja berbadan hukum yang terdaftar di kemenkum, Jasa Mandiri menaruh prioritas tertinggi pada aspek keamanan dan legalitas. Kami diawasi langsung oleh <strong>Kementerian Ketenagakerjaan RI</strong> dan <strong>Disnaker Provinsi DKI Jakarta</strong>. Kepercayaan Anda adalah pilar kami.
            </p>
            <p className="text-slate-700 leading-relaxed mb-4">
              Setiap asisten rumah tangga (ART), baby sitter, maupun perawat lansia yang kami salurkan harus melewati prosedur <em>screening</em> hingga 4 tahap wajib. Prosedur ini meliputi pengecekan validitas identitas KTP (Dukcapil), interview psikologis perilaku, verifikasi izin keluarga, hingga serangkaian uji kompetensi bersertifikasi untuk memastikan <em>Hard-Skill</em> yang dapat diandalkan oleh keluarga Anda.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-emerald-50">
            <h3 className="text-xl font-bold text-emerald-800 mb-4 border-b pb-3">4 Lapis Verifikasi Keamanan</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-emerald-600 bg-emerald-100 w-6 h-6 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <span className="text-slate-600 text-sm">Verifikasi Dokumen Kependudukan (KTP & KK) Asli</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-600 bg-emerald-100 w-6 h-6 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <span className="text-slate-600 text-sm">Pengecekan Izin Keluarga</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-600 bg-emerald-100 w-6 h-6 rounded-full flex items-center justify-center font-bold shrink-0">3</span>
                <span className="text-slate-600 text-sm">Wawancara Psikologis dan Kesiapan Mental Kerja</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-600 bg-emerald-100 w-6 h-6 rounded-full flex items-center justify-center font-bold shrink-0">4</span>
                <span className="text-slate-600 text-sm">Validasi Sertifikat Kompetensi</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* --- TESTIMONI (BAGIAN BARU DITAMBAHKAN) --- */}
      <section className="mt-24 bg-gradient-to-b from-slate-50 to-white p-8 md:p-12 rounded-3xl border border-slate-200 cv-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Kata Mereka Tentang Kami</h2>
          <div className="flex items-center justify-center gap-3 mt-4 bg-white inline-flex px-6 py-2 rounded-full shadow-sm border">
            <span className="text-4xl font-bold text-emerald-600">4.9</span>
            <div className="flex flex-col items-start">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" size={18} />)}
              </div>
              <p className="text-xs text-slate-500 font-medium">Rating di Google Maps</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Review 1 - Admin */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative hover:-translate-y-1 transition duration-300">
            <div className="flex text-yellow-400 mb-4">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" size={16} />)}
            </div>
            <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
              &quot;Yu ambil jasa art di sini ya admin baik banget terimakasih jasa mandiri sudah bantu saya.&quot;
            </p>
            <div className="flex items-center gap-3 border-t pt-4">
              <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold text-xs">MR</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">Mia Rahmawati</p>
                <p className="text-xs text-slate-500">Pengguna Jasa</p>
              </div>
            </div>
          </div>

          {/* Review 2 - Pekerja */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative hover:-translate-y-1 transition duration-300">
            <div className="flex text-yellow-400 mb-4">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" size={16} />)}
            </div>
            <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
              &quot;Baik baik banget pekerjanya, admin ramah banget... terimakasih jasa mandiri makin jaya makin sukses bisnisnya.&quot;
            </p>
            <div className="flex items-center gap-3 border-t pt-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-xs">KN</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">Khoirul Nissa</p>
                <p className="text-xs text-slate-500">Pengguna Jasa</p>
              </div>
            </div>
          </div>

          {/* Review 3 - Lokasi */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative hover:-translate-y-1 transition duration-300">
            <div className="flex text-yellow-400 mb-4">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill="currentColor" size={16} />)}
            </div>
            <p className="text-slate-700 text-sm leading-relaxed mb-6 italic">
              &quot;Mudah di cari alamat nya, titik sesuai maps, orang nya ramah2.. Sukses selalu jasa mandiri... Pokok nya mantaaapppp.&quot;
            </p>
            <div className="flex items-center gap-3 border-t pt-4">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-bold text-xs">OF</div>
              <div>
                <p className="font-bold text-slate-900 text-sm">Onky Firmansyah</p>
                <p className="text-xs text-slate-500">Local Guide</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <a
            href="https://share.google/SNQ9FyR6mSwDb2cYr"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:underline hover:text-emerald-800 transition"
          >
            <MapPin size={18} /> Kunjungi Kantor Yayasan ART Jasa Mandiri di Maps
          </a>
        </div>
      </section>

      {/* Panduan & Artikel Terbaru (Internal Linking SEO) */}
      {latestArticles && latestArticles.length > 0 && (
        <section className="mt-20 cv-auto" aria-labelledby="home-artikel-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Pusat Edukasi
              </span>
              <h2 id="home-artikel-heading" className="text-3xl font-bold text-slate-900">
                Panduan &amp; Artikel Terbaru
              </h2>
              <p className="text-slate-600 mt-2 max-w-2xl">
                Tips memilih penyalur resmi, panduan hak pekerja rumah tangga, dan info pengasuhan anak serta lansia.
              </p>
            </div>
            <Link
              href="/artikel"
              prefetch={false}
              className="inline-flex items-center gap-2 text-emerald-800 font-bold hover:text-emerald-950 transition-colors shrink-0"
            >
              Lihat Semua Artikel <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {latestArticles.map((art) => {
              const articleImgSrc = art.gambar_url || '/Image/placeholder.png';

              return (
              <Link
                key={art.id}
                href={`/artikel/${art.slug}`}
                prefetch={false}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                  <Image
                    src={articleImgSrc}
                    alt={art.judul}
                    width={640}
                    height={480}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                    unoptimized={!isOptimizableImageUrl(articleImgSrc)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-2">
                    {art.published_at
                      ? new Date(art.published_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })
                      : 'Panduan Resmi'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-emerald-800 transition-colors line-clamp-2 mb-3">
                    {art.judul}
                  </h3>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                    Baca Selengkapnya <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" className="mt-20 cv-auto">
        <h2 className="sr-only">Pertanyaan Umum tentang Penyalur Pekerja Rumah Tangga</h2>
        <FaqAccordion faqData={faqData} />
        <p className="text-center mt-6 text-slate-600">
          Masih punya pertanyaan?
          <a
            href="https://api.whatsapp.com/send?phone=628818009992&text=Halo%20Jasa%20Mandiri,%20saya%20ingin%20bertanya."
            className="text-emerald-800 hover:underline font-semibold ml-1"
            target="_blank"
            rel="noreferrer"
          >
            Chat WhatsApp Kami
          </a>
        </p>
      </section>

      {/* Call to Action */}
      <section className="mt-20 bg-emerald-900 rounded-2xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden cv-auto">
        <div className="absolute top-0 right-0 opacity-10">
          <Image src="/Image/Logo-jm.webp" width={300} height={300} alt="bg latar" loading="lazy" unoptimized />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">Siap Menemukan Asisten Impian?</h2>
            <p className="text-emerald-100 text-lg max-w-xl">
              Jangan biarkan pekerjaan rumah menumpuk. Berikan kriteria pekerja yang Anda butuhkan, dan tim kami akan mencarikannya untuk Anda.
            </p>
          </div>
          <div className="flex-shrink-0">
            <a
              href="https://api.whatsapp.com/send?phone=628818009992&text=Halo%20Jasa%20Mandiri,%20saya%20sedang%20mencari%20pekerja."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-emerald-900 font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-gray-100 hover:scale-105 transition transform"
            >
              Hubungi Kami Sekarang
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}