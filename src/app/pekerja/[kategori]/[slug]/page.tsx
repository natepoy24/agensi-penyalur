// src/app/pekerja/[kategori]/[slug]/page.tsx
import { User, Users, Briefcase, MapPin, Sparkles, Wallet, Bike, Dog, Heart, BookOpen, Utensils, Languages, XCircle, GraduationCap, Ruler, Weight } from 'lucide-react';
import { createPublicClient } from '@/utils/supabase/public';
import { notFound } from 'next/navigation';
import { type PekerjaProps } from '@/components/crudpekerja/PekerjaCard';
import ImageLightbox from '@/components/crudpekerja/ImageLightbox';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import slugify from 'slugify';
import type { Metadata } from 'next';
import Link from 'next/link';

export const revalidate = 3600;

export async function generateStaticParams() {
  const supabase = createPublicClient();
  const { data } = await supabase.from('pekerja').select('kategori, slug');

  return (data ?? [])
    .filter((p) => Boolean(p.kategori) && Boolean(p.slug))
    .map((p) => ({
      kategori: slugify(p.kategori, { lower: true, strict: true }),
      slug: p.slug,
    }));
}

// Fungsi untuk fetch data
async function getPekerja(slug: string) {
  const supabase = createPublicClient();
  // Menggunakan .maybeSingle() agar tidak error "Cannot coerce..." jika data ganda/kosong
  // Tapi idealnya slug harus unik.
  const { data, error } = await supabase
    .from('pekerja')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error mengambil detail pekerja:', error.message);
    return null;
  }
  return data as PekerjaProps | null;
}

// 🔥 PERBAIKAN 1: Tipe params sekarang adalah Promise
type Props = {
  params: Promise<{ kategori: string; slug: string }>;
};

export async function generateMetadata(
  { params }: Props
): Promise<Metadata> {
  // 🔥 PERBAIKAN 2: Await params sebelum digunakan
  const { slug, kategori } = await params;

  const pekerja = await getPekerja(slug);

  if (!pekerja) {
    notFound();
  }

  const kategoriSlug = slugify(pekerja.kategori, { lower: true, strict: true });
  if (kategori !== kategoriSlug) {
    notFound();
  }

  const title = `${pekerja.nama} - ${pekerja.kategori} (${pekerja.lokasi})`;
  const description = `Lihat profil lengkap ${pekerja.nama}, ${pekerja.kategori} berpengalaman ${pekerja.pengalaman} tahun asal ${pekerja.lokasi}. Gaji Rp ${pekerja.gaji?.toLocaleString('id-ID')}. Status: ${pekerja.status}.`;
  const pageUrl = `https://penyalurkerja.com/pekerja/${kategoriSlug}/${pekerja.slug}`;
  const ogImage = pekerja.fotoUrl || '/Image/og-banner.jpg';

  return {
    title: title,
    description: description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: title,
      description: description,
      url: pageUrl,
      images: [ogImage],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title: title,
      description: description,
      images: [ogImage],
    },
  };
}

export default async function PekerjaDetailPage({ params }: Props) {
  // 🔥 PERBAIKAN 3: Await params sebelum digunakan
  const { slug, kategori } = await params;

  const pekerja = await getPekerja(slug);

  if (!pekerja) {
    notFound();
  }

  const kategoriSlug = slugify(pekerja.kategori, { lower: true, strict: true });
  if (kategori !== kategoriSlug) {
    notFound();
  }

  const whatsappUrl = `https://api.whatsapp.com/send?phone=628818009992&text=${encodeURIComponent(`Halo, apakah ${pekerja.kategori} dengan nama ${pekerja.nama} masih tersedia?`)}`;
  const schemaImage = pekerja.fotoUrl || 'https://penyalurkerja.com/Image/og-banner.jpg';

  // Schema Person
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": pekerja.nama,
    "image": schemaImage,
    "jobTitle": pekerja.kategori,
    "age": pekerja.umur,
    "nationality": pekerja.suku,
    "description": pekerja.deskripsi,
    "homeLocation": {
      "@type": "Place",
      "name": pekerja.lokasi
    },
    "skills": pekerja.keterampilan?.split(",").map(s => s.trim()),
    "knowsLanguage": pekerja.bahasa_asing?.join(", "),
    "worksFor": {
      "@type": "Organization",
      "name": "Jasa Mandiri Agency",
      "url": "https://penyalurkerja.com",
      "logo": "https://penyalurkerja.com/Image/Logo-jm.png"
    }
  };

  // Schema Product
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `Jasa ${pekerja.kategori} - ${pekerja.nama}`,
    "image": schemaImage,
    "description": `Layanan ${pekerja.kategori} profesional oleh ${pekerja.nama}, pengalaman ${pekerja.pengalaman} tahun.`,
    "brand": {
      "@type": "Brand",
      "name": "Jasa Mandiri Agency"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://penyalurkerja.com/pekerja/${kategoriSlug}/${pekerja.slug}`,
      "priceCurrency": "IDR",
      "price": pekerja.gaji,
      "availability": pekerja.status === "Tersedia" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  const formatRupiah = (angka: number | null | undefined) => {
    if (angka === null || typeof angka === 'undefined') return 'N/A';
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const keterampilanList = pekerja.keterampilan?.split(',').map((skill: string) => skill.trim()).filter((skill: string) => skill);
  const kekuranganList = pekerja.kekurangan?.split(',').map((item: string) => item.trim()).filter((item: string) => item);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />

      <div className="bg-slate-50 pt-24 pb-20 px-4">
        <div className="container mx-auto">

          <Breadcrumbs
            crumbs={[
              { name: 'Beranda', path: '/' },
              { name: 'Pekerja', path: '/pekerja' },
              { name: pekerja.kategori, path: `/pekerja?kategori=${pekerja.kategori}` },
              { name: pekerja.nama, path: `/pekerja/${kategoriSlug}/${pekerja.slug}` }
            ]}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="md:col-span-1">
              <div className="relative w-full rounded-lg overflow-hidden group">
                <div className={pekerja.status === "Akan Tersedia" ? "grayscale opacity-80" : ""}>
                  <ImageLightbox src={pekerja.fotoUrl} alt={`Foto ${pekerja.nama}`} />
                </div>

                {/* Logika Kondisional untuk Watermark */}
                {pekerja.status === "Akan Tersedia" && (
                  <div
                    className="absolute top-0 left-0 w-full h-full flex items-center justify-center p-4 text-center pointer-events-none"
                    style={{
                      backgroundColor: "rgba(128, 128, 128, 0.5)",
                    }}
                  >
                    <span
                      className="font-bold text-white text-3xl md:text-4xl uppercase tracking-wider drop-shadow-md lg:-rotate-12"
                      style={{
                        display: "block",
                        lineHeight: "1.1",
                      }}
                    >
                      Akan Tersedia
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="md:col-span-2 bg-white p-8 rounded-lg shadow-lg">
              <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${pekerja.status === 'Tersedia' ? 'bg-emerald-100 text-emerald-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {pekerja.status}
              </span>
              <h1 className="mt-4 text-4xl font-serif font-bold text-slate-800">{pekerja.nama}</h1>
              <h2 className="mt-2 text-xl font-semibold text-emerald-700">{pekerja.kategori}</h2>

              <div className="mt-6 border-t pt-6 text-slate-600 space-y-4">
                <div className="flex items-center gap-3"><User /><span>Usia: <strong>{pekerja.umur} tahun</strong></span></div>
                <div className="flex items-center gap-3"><Users /><span>Suku: <strong>{pekerja.suku || '-'}</strong></span></div>
                <div className="flex items-center gap-3"><Briefcase /><span>Pengalaman: <strong>{pekerja.pengalaman} tahun</strong></span></div>
                <div className="flex items-center gap-3"><MapPin /><span>Kota Asal: <strong>{pekerja.lokasi}</strong></span></div>
                <div className="flex items-center gap-3"><Wallet /><span>Gaji: <strong>Rp {formatRupiah(pekerja.gaji)} / bulan</strong></span></div>
                {pekerja.status_perkawinan && <div className="flex items-center gap-3"><Heart /><span>Status Perkawinan: <strong>{pekerja.status_perkawinan}</strong></span></div>}
                {pekerja.agama && <div className="flex items-center gap-3"><BookOpen /><span>Agama: <strong>{pekerja.agama}</strong></span></div>}
                {/* Pendidikan */}
                <div className="flex items-start gap-4">
                  <GraduationCap className="w-7 h-7 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-600 text-lg">
                    Pendidikan: <span className="font-bold text-slate-800">{pekerja.pendidikan_terakhir || '-'}</span>
                  </p>
                </div>

                {/* Tinggi Badan */}
                <div className="flex items-start gap-4">
                  <Ruler className="w-7 h-7 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-600 text-lg">
                    Tinggi Badan: <span className="font-bold text-slate-800">{pekerja.tinggi_badan ? `${pekerja.tinggi_badan} cm` : '-'}</span>
                  </p>
                </div>

                {/* Berat Badan */}
                <div className="flex items-start gap-4">
                  <Weight className="w-7 h-7 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-600 text-lg">
                    Berat Badan: <span className="font-bold text-slate-800">{pekerja.berat_badan ? `${pekerja.berat_badan} kg` : '-'}</span>
                  </p>
                </div>
              </div>

              <fieldset className="mt-6 border-t pt-2">
                <legend className="text-lg font-bold text-slate-800 mb-3">Kemampuan & Informasi Tambahan</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm text-slate-600">
                  {pekerja.keahlian_khusus && <div className="flex items-start gap-2"><Sparkles className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Keahlian Khusus:</strong> {pekerja.keahlian_khusus}</div></div>}
                  {pekerja.bahasa_asing && pekerja.bahasa_asing.length > 0 && <div className="flex items-start gap-2"><Languages className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Bahasa Asing:</strong> {pekerja.bahasa_asing.join(', ')}</div></div>}
                  {pekerja.masakan_khusus && <div className="flex items-start gap-2"><Utensils className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Masakan Khusus:</strong> {pekerja.masakan_khusus}</div></div>}
                  <div className="flex items-start gap-2"><Bike className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Bisa Bawa Motor:</strong> {pekerja.bisa_bawa_motor ? 'Ya' : 'Tidak'}</div></div>
                  <div className="flex items-start gap-2"><Dog className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Takut Anjing:</strong> {pekerja.takut_anjing ? 'Ya' : 'Tidak'}</div></div>
                  <div className="flex items-start gap-2"><Utensils className="w-4 h-4 mt-1 shrink-0 text-emerald-600" /><div><strong>Bisa Masak Babi:</strong> {pekerja.bisa_masak_babi ? 'Ya' : 'Tidak'}</div></div>
                </div>
              </fieldset>

              {keterampilanList && keterampilanList.length > 0 && (
                <div className="mt-6 border-t pt-6">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-600" /> Keterampilan
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {keterampilanList.map((s: string, i: number) => (
                      <span key={i} className="bg-slate-100 text-slate-700 text-sm font-medium px-3 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </div>
              )}

              {kekuranganList && kekuranganList.length > 0 && (
                <div className="mt-6 border-t pt-6">
                  <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <XCircle className="w-5 h-5 text-red-600" />
                    Kekurangan
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {kekuranganList.map((item: string, index: number) => (
                      <span key={index} className="bg-slate-100 text-slate-700 text-sm font-medium px-3 py-1 rounded-full">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 border-t pt-6">
                <h3 className="text-lg font-bold text-slate-800">Tentang {pekerja.nama.split(' ')[0]}</h3>
                <p className="mt-2 text-slate-600">{pekerja.deskripsi}</p>
              </div>

              <div className="mt-8 text-right">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-3 bg-emerald-700 text-white font-semibold rounded-md hover:bg-emerald-800 transition-colors"
                >
                  Jadwalkan Wawancara
                </a>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-200">
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  Prosedur Wawancara &amp; Garansi Penempatan
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Setiap kandidat {pekerja.kategori} di PT Jasa Mandiri Agency telah melalui verifikasi identitas resmi (KTP asli, Kartu Keluarga, dan domisili asal), pemeriksaan latar belakang keluarga, serta pengarahan standar etika kerja rumah tangga sebelum ditempatkan ke rumah pengguna jasa di area Jabodetabek maupun luar kota. Seluruh penempatan dinaungi perusahaan berizin resmi tanpa perantara perorangan.
                </p>
                <div className="grid sm:grid-cols-3 gap-4 text-sm">
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="font-bold text-slate-800 mb-1">1. Wawancara Fleksibel</p>
                    <p className="text-slate-600">Konsultasikan kebutuhan keluarga Anda lalu jadwalkan wawancara langsung via Video Call WhatsApp atau tatap muka di kantor resmi Lebak Bulus, Jakarta Selatan.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="font-bold text-slate-800 mb-1">2. Kontrak Resmi</p>
                    <p className="text-slate-600">Seluruh kesepakatan gaji bulanan, hari libur atau cuti, tanggung jawab harian, serta hak dan kewajiban dituangkan dalam perjanjian kerja bermaterai.</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                    <p className="font-bold text-slate-800 mb-1">3. Garansi Penggantian</p>
                    <p className="text-slate-600">Dilindungi masa garansi penempatan resmi hingga 3 kali penggantian kandidat dan kebijakan pengembalian sesuai halaman <Link href="/syarat-ketentuan" className="text-emerald-800 font-semibold underline hover:text-emerald-950">Syarat &amp; Ketentuan</Link>.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}