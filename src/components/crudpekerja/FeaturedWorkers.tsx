// src/components/FeaturedWorkers.tsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import slugify from 'slugify';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';
import { createClient } from '@/utils/supabase/client';
import { type PekerjaProps } from './PekerjaCard';
import { ArrowRightCircle, Briefcase, MapPin, Wallet } from 'lucide-react';

const formatRupiah = (number: number | null | undefined) => {
  if (!number) return 'N/A';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

const WorkerCard = ({ worker }: { worker: PekerjaProps }) => {
  const kategoriSlug = slugify(worker.kategori, { lower: true, strict: true, remove: /[*+~.()'"!:@]/g });

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            {/* ✅ Ganti <img> dengan Next.js <Image /> */}
            <Image
              src={worker.fotoUrl}
              alt={worker.nama}
              width={64}
              height={64}
              sizes="64px"
              loading="lazy"
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-100"
            />
            <div>
              <h3 className="text-xl font-bold text-gray-900">{worker.nama}</h3>
              <p className="text-blue-700 font-semibold">{worker.kategori}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-800 flex-shrink-0">{worker.status}</span>
            {worker.suku && (
              <p className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 flex-shrink-0">Suku {worker.suku}</p>
            )}
          </div>
        </div>

        <div className="space-y-2 text-gray-600 text-sm">
          <p><Briefcase className="inline-block w-4 h-4 mr-2" /><strong>Pengalaman:</strong> {worker.pengalaman} tahun</p>
          <p><MapPin className="inline-block w-4 h-4 mr-2" /><strong>Kota Asal:</strong> {worker.lokasi}</p>
          <p><Wallet className="inline-block w-4 h-4 mr-2" /><strong>Gaji:</strong> {formatRupiah(worker.gaji)}</p>
        </div>
      </div>

      {/*  Link ke halaman detail */}
      <Link
        href={`/pekerja/${kategoriSlug}/${worker.slug}`}
        prefetch={false}
        className="block w-[calc(100%-3rem)] mx-6 mb-6 mt-auto text-center rounded-full bg-blue-600 text-white font-semibold py-3 px-4 hover:shadow-lg transition-transform hover:-translate-y-0.5"
      >
        Lihat Detail
      </Link>
    </div>
  );
};

// ✅ Komponen utama daftar pekerja unggulan
export default function FeaturedWorkers({
  initialWorkers = [],
}: {
  initialWorkers?: PekerjaProps[];
}) {
  const [workers, setWorkers] = useState<PekerjaProps[]>(initialWorkers);
  const [filter, setFilter] = useState('Semua');

  useEffect(() => {
    if (filter === 'Semua' && initialWorkers.length > 0) {
      setWorkers(initialWorkers);
      return;
    }

    let cancelled = false;
    const fetchWorkers = async () => {
      const supabase = createClient();
      let query = supabase
        .from('pekerja')
        .select('*')
        .eq('status', 'Tersedia')
        .limit(6); // Ambil maksimal 6 pekerja

      if (filter !== 'Semua') {
        query = query.eq('kategori', filter);
      }

      const { data } = await query;
      if (!cancelled && data) setWorkers(data);
    };

    fetchWorkers();
    return () => {
      cancelled = true;
    };
  }, [filter, initialWorkers]);

  const filters = ['Semua', 'Baby Sitter', 'Perawat Lansia', 'Asisten Rumah Tangga'];

  const viewAllUrl =
    filter === 'Semua'
      ? '/pekerja'
      : `/pekerja?kategori=${encodeURIComponent(filter)}`;

  return (
    <section className="mt-20">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-gray-800">Kandidat Unggulan Kami</h3>
        <p className="mt-2 text-lg text-slate-700">Pilih kategori untuk melihat kandidat terbaik.</p>
      </div>

      {/* ✅ Tombol Filter */}
      <div className="flex justify-center flex-wrap gap-2 md:gap-4 my-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`filter-btn py-2 px-4 rounded-full font-semibold shadow-sm hover:bg-gray-100 transition ${filter === f ? 'active bg-blue-600 text-white' : 'bg-white text-gray-700'
              }`}
          >
            {f === 'Asisten Rumah Tangga' ? 'ART' : f}
          </button>
        ))}
      </div>

      {/* ✅ Swiper Slider */}
      <div className="relative px-2 sm:px-6">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          className="pb-12"
        >
          {workers.map((worker) => (
            <SwiperSlide key={worker.id} className="p-2 h-auto flex">
              <WorkerCard worker={worker} />
            </SwiperSlide>
          ))}
          {/* ✅ Slide terakhir: tombol "Lihat Semua" */}
          <SwiperSlide className="p-2 h-auto flex">
            <Link href={viewAllUrl} prefetch={false} className="w-full">
              <div className="cursor-pointer bg-white rounded-xl shadow-lg w-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 h-full">
                <ArrowRightCircle className="h-12 w-12 text-blue-500" />
                <h3 className="mt-4 text-xl font-semibold">
                  {filter === 'Semua'
                    ? 'Lihat Semua Pekerja'
                    : `Lihat Semua ${filter === 'Asisten Rumah Tangga' ? 'ART' : filter}`}
                </h3>
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
