"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';

export default function FilterControls() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentSearchParam = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(currentSearchParam);

  useEffect(() => {
    setSearchTerm(currentSearchParam);
  }, [currentSearchParam]);

  useEffect(() => {
    const trimmed = searchTerm.trim();
    if (trimmed === currentSearchParam) return;

    const timer = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (trimmed) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }
      params.delete('page');
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm, currentSearchParam, pathname, router, searchParams]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    params.delete('page');

    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="relative flex-grow flex items-center">
        <Search className="absolute left-3.5 text-slate-500 pointer-events-none" size={20} aria-hidden="true" />
        <input
          type="text"
          name="search"
          aria-label="Cari pekerja berdasarkan nama"
          placeholder="Cari berdasarkan nama..."
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 focus:border-emerald-600 focus:bg-white focus:ring-emerald-600 text-slate-900"
        />
      </div>
      <select
        name="kategori"
        aria-label="Filter kategori pekerja"
        onChange={handleSelectChange}
        value={searchParams.get('kategori') || ''}
        className="rounded-xl border border-slate-300 bg-slate-50 py-2.5 px-4 focus:border-emerald-600 focus:bg-white focus:ring-emerald-600 text-slate-900"
      >
        <option value="">Semua Kategori</option>
        <option value="Baby Sitter">Baby Sitter</option>
        <option value="Perawat Lansia">Perawat Lansia</option>
        <option value="Asisten Rumah Tangga">Asisten Rumah Tangga</option>
        <option value="Supir">Supir</option>
        <option value="Tukang Kebun">Tukang Kebun</option>
      </select>
      <select
        name="status"
        aria-label="Filter status ketersediaan"
        onChange={handleSelectChange}
        value={searchParams.get('status') || ''}
        className="rounded-xl border border-slate-300 bg-slate-50 py-2.5 px-4 focus:border-emerald-600 focus:bg-white focus:ring-emerald-600 text-slate-900"
      >
        <option value="">Semua Status</option>
        <option value="Tersedia">Tersedia</option>
        <option value="Akan Tersedia">Akan Tersedia</option>
      </select>
    </div>
  );
}
