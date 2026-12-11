"use client";

import { Search } from 'lucide-react';

interface FilterControlsProps {
  searchTerm: string;
  kategori: string;
  status: string;
  onSearchChange: (value: string) => void;
  onKategoriChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

export default function FilterControls({
  searchTerm,
  kategori,
  status,
  onSearchChange,
  onKategoriChange,
  onStatusChange,
}: FilterControlsProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="relative flex-grow flex items-center">
        <Search className="absolute left-3.5 text-slate-500 pointer-events-none" size={20} aria-hidden="true" />
        <input
          type="text"
          name="search"
          aria-label="Cari pekerja berdasarkan nama"
          placeholder="Cari berdasarkan nama..."
          onChange={(e) => onSearchChange(e.target.value)}
          value={searchTerm}
          className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 focus:border-emerald-600 focus:bg-white focus:ring-emerald-600 text-slate-900"
        />
      </div>
      <select
        name="kategori"
        aria-label="Filter kategori pekerja"
        onChange={(e) => onKategoriChange(e.target.value)}
        value={kategori}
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
        onChange={(e) => onStatusChange(e.target.value)}
        value={status}
        className="rounded-xl border border-slate-300 bg-slate-50 py-2.5 px-4 focus:border-emerald-600 focus:bg-white focus:ring-emerald-600 text-slate-900"
      >
        <option value="">Semua Status</option>
        <option value="Tersedia">Tersedia</option>
        <option value="Akan Tersedia">Akan Tersedia</option>
      </select>
    </div>
  );
}
