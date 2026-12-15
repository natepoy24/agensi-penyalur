// src/components/crudpekerja/FeaturedWorkers.tsx
"use client";

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { type PekerjaProps } from './PekerjaCard';
import { isOptimizableImageUrl } from '@/utils/image';
import { ArrowRightCircle, Briefcase, ChevronLeft, ChevronRight, MapPin, Wallet } from 'lucide-react';

const formatRupiah = (number: number | null | undefined) => {
  if (!number) return 'N/A';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
};

const toKategoriSlug = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[*+~.()'"!:@]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const WorkerCard = ({ worker }: { worker: PekerjaProps }) => {
  const kategoriSlug = toKategoriSlug(worker.kategori);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-full w-full flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Image
              src={worker.fotoUrl}
              alt={worker.nama}
              width={64}
              height={64}
              loading="lazy"
              unoptimized={!isOptimizableImageUrl(worker.fotoUrl)}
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

      {/* Link ke halaman detail */}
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

export default function FeaturedWorkers({
  initialWorkers = [],
}: {
  initialWorkers?: PekerjaProps[];
}) {
  const [workers, setWorkers] = useState<PekerjaProps[]>(initialWorkers);
  const [filter, setFilter] = useState('Semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isNearViewport, setIsNearViewport] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isInitialMountRef = useRef(true);
  const isSectionVisibleRef = useRef(false);
  const isPausedRef = useRef(false);
  const activeIndexRef = useRef(0);
  const visibleSlidesRef = useRef<Set<number>>(new Set());

  const totalSlides = workers.length + 1;

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      if (filter === 'Semua' && initialWorkers.length > 0) {
        return;
      }
    }

    setActiveIndex(0);
    activeIndexRef.current = 0;
    visibleSlidesRef.current.clear();
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }

    if (filter === 'Semua' && initialWorkers.length > 0) {
      setWorkers(initialWorkers);
      return;
    }

    let cancelled = false;
    const fetchWorkers = async () => {
      const { createClient } = await import('@/utils/supabase/client');
      const supabase = createClient();
      let query = supabase
        .from('pekerja')
        .select('*')
        .eq('status', 'Tersedia')
        .limit(6);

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

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track || totalSlides <= 0) return;

    const clampedIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    const targetEl = track.children[clampedIndex] as HTMLElement | undefined;
    if (!targetEl) return;

    track.scrollTo({ left: targetEl.offsetLeft, behavior: 'smooth' });
  }, [totalSlides]);

  // Track whether the carousel section is near/in viewport so observers & autoplay stay idle above the fold
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = Boolean(entries[0]?.isIntersecting);
        isSectionVisibleRef.current = isVisible;
        if (isVisible) {
          setIsNearViewport(true);
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  // Track active slide asynchronously without reading layout metrics on mount
  useEffect(() => {
    if (!isNearViewport) return;
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return;

    visibleSlidesRef.current.clear();
    const slideElements = Array.from(track.children);
    if (slideElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const idxAttr = (entry.target as HTMLElement).dataset.slideIndex;
          if (idxAttr === undefined) continue;
          const idx = Number(idxAttr);
          if (entry.isIntersecting) {
            visibleSlidesRef.current.add(idx);
          } else {
            visibleSlidesRef.current.delete(idx);
          }
        }
        if (visibleSlidesRef.current.size > 0) {
          const firstVisible = Math.min(...visibleSlidesRef.current);
          setActiveIndex(firstVisible);
        }
      },
      { root: track, threshold: 0.6 }
    );

    for (const child of slideElements) {
      observer.observe(child);
    }

    return () => observer.disconnect();
  }, [isNearViewport, workers]);

  // Autoplay every 4s only while section is visible and not paused by interaction
  useEffect(() => {
    if (!isNearViewport || totalSlides <= 1) return;

    const intervalId = setInterval(() => {
      if (!isSectionVisibleRef.current || isPausedRef.current) return;
      const track = trackRef.current;
      if (!track) return;

      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      const nextIndex = atEnd ? 0 : activeIndexRef.current + 1;
      scrollToSlide(nextIndex);
    }, 4000);

    return () => clearInterval(intervalId);
  }, [isNearViewport, totalSlides, scrollToSlide]);

  const filters = ['Semua', 'Baby Sitter', 'Perawat Lansia', 'Asisten Rumah Tangga'];

  const viewAllUrl =
    filter === 'Semua'
      ? '/pekerja'
      : `/pekerja?kategori=${encodeURIComponent(filter)}`;

  return (
    <section ref={sectionRef} className="mt-20 cv-auto">
      <div className="text-center">
        <h3 className="text-3xl font-bold text-gray-800">Kandidat Unggulan Kami</h3>
        <p className="mt-2 text-lg text-slate-700">Pilih kategori untuk melihat kandidat terbaik.</p>
      </div>

      {/* Tombol Filter */}
      <div className="flex justify-center flex-wrap gap-2 md:gap-4 my-8">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`filter-btn py-2 px-4 rounded-full font-semibold shadow-sm hover:bg-gray-100 transition ${filter === f ? 'active bg-blue-600 text-white hover:bg-blue-700' : 'bg-white text-gray-700'
              }`}
          >
            {f === 'Asisten Rumah Tangga' ? 'ART' : f}
          </button>
        ))}
      </div>

      {/* CSS Scroll-Snap Carousel */}
      <div
        className="relative px-2 sm:px-6"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
        }}
        onTouchStart={() => {
          isPausedRef.current = true;
        }}
        onFocusCapture={() => {
          isPausedRef.current = true;
        }}
        onBlurCapture={() => {
          isPausedRef.current = false;
        }}
      >
        <div
          ref={trackRef}
          role="region"
          aria-label="Daftar kandidat unggulan"
          className="relative flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {workers.map((worker, idx) => (
            <div
              key={worker.id}
              data-slide-index={idx}
              className="w-full md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] shrink-0 snap-start p-2 flex"
            >
              <WorkerCard worker={worker} />
            </div>
          ))}
          {/* Slide terakhir: tombol "Lihat Semua" */}
          <div
            data-slide-index={workers.length}
            className="w-full md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)] shrink-0 snap-start p-2 flex"
          >
            <Link href={viewAllUrl} prefetch={false} className="w-full flex">
              <div className="cursor-pointer bg-white rounded-xl shadow-lg w-full flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 h-full min-h-[260px]">
                <ArrowRightCircle className="h-12 w-12 text-blue-500" />
                <h3 className="mt-4 text-xl font-semibold">
                  {filter === 'Semua'
                    ? 'Lihat Semua Pekerja'
                    : `Lihat Semua ${filter === 'Asisten Rumah Tangga' ? 'ART' : filter}`}
                </h3>
              </div>
            </Link>
          </div>
        </div>

        {/* Prev / Next Navigation Buttons */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Kandidat sebelumnya"
              className="hidden sm:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 text-slate-700 shadow-md border border-slate-200 hover:bg-blue-600 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Kandidat berikutnya"
              className="hidden sm:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/95 text-slate-700 shadow-md border border-slate-200 hover:bg-blue-600 hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}

        {/* Pagination Dots */}
        {totalSlides > 1 && (
          <div className="flex items-center justify-center gap-2 mt-2">
            {Array.from({ length: totalSlides }, (_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                aria-current={activeIndex === idx ? 'true' : undefined}
                className={`w-2.5 h-2.5 rounded-full bg-blue-600 transition-[transform,opacity] duration-300 ${
                  activeIndex === idx ? 'scale-125 opacity-100' : 'scale-100 opacity-30 hover:opacity-60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
