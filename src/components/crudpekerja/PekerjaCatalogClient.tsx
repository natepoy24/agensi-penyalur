"use client";

import { useCallback, useEffect, useMemo, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import PekerjaCard, { type PekerjaProps } from './PekerjaCard';
import FilterControls from './FilterControls';
import Pagination from './Pagination';

const ITEMS_PER_PAGE = 8;

function syncUrlQuery(
  pathname: string,
  next: { search: string; kategori: string; status: string; page: number },
  mode: 'replace' | 'push'
) {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams();
  if (next.search.trim()) params.set('search', next.search.trim());
  if (next.kategori) params.set('kategori', next.kategori);
  if (next.status) params.set('status', next.status);
  if (next.page > 1) params.set('page', String(next.page));
  const qs = params.toString();
  const nextUrl = qs ? `${pathname}?${qs}` : pathname;
  if (mode === 'push') {
    window.history.pushState(null, '', nextUrl);
  } else {
    window.history.replaceState(null, '', nextUrl);
  }
}

export function PekerjaGridShell({
  workers,
  onResetFilters,
}: {
  workers: PekerjaProps[];
  onResetFilters?: () => void;
}) {
  return (
    <section aria-labelledby="daftar-pekerja-heading">
      <h2 id="daftar-pekerja-heading" className="sr-only">
        Daftar Kandidat Pekerja
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {workers.length > 0 ? (
          workers.map((pekerja, index) => (
            <PekerjaCard key={pekerja.id} pekerja={pekerja} priority={index === 0} />
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
            <div className="inline-block p-6 bg-slate-50 rounded-full mb-4">
              <svg
                className="w-12 h-12 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Pekerja Tidak Ditemukan</h3>
            <p className="text-slate-600 mb-4">
              Tidak ada pekerja yang cocok dengan kriteria filter Anda saat ini.
              <br />
              Silakan ubah filter untuk menemukan pekerja lain.
            </p>
            {onResetFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-semibold hover:bg-emerald-800 transition-colors"
              >
                Tampilkan Semua Pekerja
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function PekerjaCatalogClient({ workers }: { workers: PekerjaProps[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlKategori = searchParams.get('kategori') || '';
  const urlStatus = searchParams.get('status') || '';
  const urlSearch = searchParams.get('search') || '';
  const parsedPage = Number.parseInt(searchParams.get('page') || '1', 10);
  const urlPage = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;

  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [kategori, setKategori] = useState(urlKategori);
  const [status, setStatus] = useState(urlStatus);
  const [page, setPage] = useState(urlPage);

  // Sinkronkan apabila URL berubah dari navigasi luar atau tombol Back/Forward
  useEffect(() => {
    setSearchTerm(urlSearch);
    setKategori(urlKategori);
    setStatus(urlStatus);
    setPage(urlPage);
  }, [urlSearch, urlKategori, urlStatus, urlPage]);

  // Debounce pembaruan URL saat pengguna mengetik di kotak pencarian (tanpa memicu request server)
  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed === urlSearch) return;

    const timer = setTimeout(() => {
      syncUrlQuery(pathname, { search: trimmed, kategori, status, page: 1 }, 'replace');
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, urlSearch, pathname, kategori, status]);

  const filteredWorkers = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return workers.filter((worker) => {
      if (kategori && worker.kategori !== kategori) return false;
      if (status && worker.status !== status) return false;
      if (q && !worker.nama.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [workers, kategori, status, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredWorkers.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * ITEMS_PER_PAGE;
  const visibleWorkers = filteredWorkers.slice(start, start + ITEMS_PER_PAGE);

  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    setPage(1);
  }, []);

  const handleKategoriChange = useCallback(
    (value: string) => {
      setKategori(value);
      setPage(1);
      syncUrlQuery(pathname, { search: searchTerm, kategori: value, status, page: 1 }, 'replace');
    },
    [pathname, searchTerm, status]
  );

  const handleStatusChange = useCallback(
    (value: string) => {
      setStatus(value);
      setPage(1);
      syncUrlQuery(pathname, { search: searchTerm, kategori, status: value, page: 1 }, 'replace');
    },
    [pathname, searchTerm, kategori]
  );

  const handlePageChange = useCallback(
    (nextPage: number) => {
      setPage(nextPage);
      syncUrlQuery(pathname, { search: searchTerm, kategori, status, page: nextPage }, 'push');
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [pathname, searchTerm, kategori, status]
  );

  const handleResetFilters = useCallback(() => {
    setSearchTerm('');
    setKategori('');
    setStatus('');
    setPage(1);
    syncUrlQuery(pathname, { search: '', kategori: '', status: '', page: 1 }, 'replace');
  }, [pathname]);

  const buildPageHref = useCallback(
    (pageNumber: number) => {
      const params = new URLSearchParams();
      if (searchTerm.trim()) params.set('search', searchTerm.trim());
      if (kategori) params.set('kategori', kategori);
      if (status) params.set('status', status);
      if (pageNumber > 1) params.set('page', String(pageNumber));
      const qs = params.toString();
      return qs ? `${pathname}?${qs}` : pathname;
    },
    [pathname, searchTerm, kategori, status]
  );

  return (
    <>
      <div className="mb-12 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
        <FilterControls
          searchTerm={searchTerm}
          kategori={kategori}
          status={status}
          onSearchChange={handleSearchChange}
          onKategoriChange={handleKategoriChange}
          onStatusChange={handleStatusChange}
        />
      </div>

      <PekerjaGridShell workers={visibleWorkers} onResetFilters={handleResetFilters} />

      {filteredWorkers.length > ITEMS_PER_PAGE && (
        <div className="mt-16">
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            buildPageHref={buildPageHref}
            onPageChange={handlePageChange}
          />
        </div>
      )}
    </>
  );
}
