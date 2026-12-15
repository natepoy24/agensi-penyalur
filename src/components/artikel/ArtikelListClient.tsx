"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Eye, FileText } from "lucide-react";
import { isOptimizableImageUrl } from "@/utils/image";

export interface ArtikelCardItem {
  id: string | number;
  judul: string;
  slug: string;
  gambar_url?: string | null;
  published_at: string;
  views?: number | null;
  tags?: string | null;
}

const ITEMS_PER_PAGE = 18;

export default function ArtikelListClient({ articles }: { articles: ArtikelCardItem[] }) {
  const [currentPage, setCurrentPage] = useState(1);

  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-24 bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200 mb-24 max-w-4xl mx-auto">
        <FileText className="w-16 h-16 text-slate-400 mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Belum ada artikel publik</h2>
        <p className="text-slate-600 font-light">Artikel yang diterbitkan akan muncul di sini.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(articles.length / ITEMS_PER_PAGE);
  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleArticles = articles.slice(start, start + ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section aria-labelledby="artikel-grid-heading" className="mb-24">
      <h2 id="artikel-grid-heading" className="sr-only">
        Daftar Artikel &amp; Panduan Terbaru
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {visibleArticles.map((article, idx) => {
          const tagsArray = article.tags
            ? article.tags.split(",").map((t) => t.trim()).filter(Boolean)
            : [];
          const isFirst = currentPage === 1 && idx === 0;
          const imgSrc = article.gambar_url || "/Image/placeholder.png";

          return (
            <Link
              href={`/artikel/${article.slug}`}
              prefetch={false}
              key={article.id}
              className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Image Thumbnail */}
              <div className="w-full aspect-[4/3] bg-slate-100 overflow-hidden relative">
                <Image
                  src={imgSrc}
                  alt={article.judul}
                  width={640}
                  height={480}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  priority={isFirst}
                  loading={isFirst ? "eager" : "lazy"}
                  fetchPriority={isFirst ? "high" : undefined}
                  unoptimized={!isOptimizableImageUrl(imgSrc)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Badge Views di atas gambar */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-white/50">
                  <Eye className="w-3.5 h-3.5 text-emerald-800" aria-hidden="true" />
                  <span className="text-xs font-bold text-slate-800">{article.views || 0}</span>
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                {/* Tanggal Publish */}
                <div className="text-xs font-bold text-emerald-800 mb-3 uppercase tracking-widest">
                  {new Date(article.published_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </div>

                <h3 className="text-2xl font-black text-slate-800 leading-tight mb-4 group-hover:text-emerald-800 transition-colors line-clamp-2">
                  {article.judul}
                </h3>

                {/* Tags */}
                <div className="mt-auto pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                  {tagsArray.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider rounded-lg border border-slate-200 group-hover:bg-emerald-50 group-hover:text-emerald-800 group-hover:border-emerald-200 transition-colors"
                    >
                      #{tag}
                    </span>
                  ))}
                  {tagsArray.length > 3 && (
                    <span className="px-3 py-1 bg-slate-50 text-slate-700 text-xs font-bold rounded-lg border border-slate-200">
                      +{tagsArray.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <nav aria-label="Navigasi Halaman Artikel" className="mt-14 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            aria-label="Halaman artikel sebelumnya"
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold text-sm hover:bg-emerald-50 hover:border-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" /> Sebelumnya
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => handlePageChange(pageNum)}
              aria-label={`Halaman ${pageNum}`}
              aria-current={currentPage === pageNum ? "page" : undefined}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition ${
                currentPage === pageNum
                  ? "bg-emerald-800 text-white border-emerald-800 shadow-sm"
                  : "bg-white text-slate-800 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300"
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            aria-label="Halaman artikel berikutnya"
            className="inline-flex items-center gap-1 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 font-semibold text-sm hover:bg-emerald-50 hover:border-emerald-300 disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Berikutnya <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}

      {/* Arsip Tautan Teks agar semua artikel tetap mudah dirayapi search engine tanpa memuat gambar berat */}
      {totalPages > 1 && (
        <div className="mt-12 pt-8 border-t border-slate-200">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
            Indeks Semua Artikel ({articles.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {articles.map((a) => (
              <Link
                key={`idx-${a.id}`}
                href={`/artikel/${a.slug}`}
                prefetch={false}
                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-800 transition"
              >
                {a.judul}
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
