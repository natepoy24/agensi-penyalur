'use client';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  buildPageHref: (pageNumber: number) => string;
  onPageChange: (pageNumber: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  buildPageHref,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    let start = Math.max(1, currentPage - 2);
    let end = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) {
      end = Math.min(totalPages, 5);
    }
    if (currentPage >= totalPages - 2) {
      start = Math.max(1, totalPages - 4);
    }

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  const visiblePages = getVisiblePages();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, pageNumber: number) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onPageChange(pageNumber);
  };

  return (
    <div className="flex justify-center items-center mt-12 gap-2 flex-wrap">
      {currentPage <= 1 ? (
        <span
          aria-disabled="true"
          className="px-4 py-2 border rounded-md text-sm font-medium opacity-50 bg-gray-100 text-gray-500 cursor-not-allowed"
        >
          Sebelumnya
        </span>
      ) : (
        <a
          href={buildPageHref(currentPage - 1)}
          onClick={(e) => handleClick(e, currentPage - 1)}
          className="px-4 py-2 border rounded-md text-sm font-medium transition-colors bg-white text-slate-700 hover:bg-slate-50"
        >
          Sebelumnya
        </a>
      )}

      <div className="flex gap-1 flex-wrap justify-center">
        {visiblePages[0] > 1 && (
          <>
            <a
              href={buildPageHref(1)}
              onClick={(e) => handleClick(e, 1)}
              className="px-3 md:px-4 py-2 border rounded-md text-sm font-medium transition-colors bg-white text-slate-700 hover:bg-slate-50"
            >
              1
            </a>
            {visiblePages[0] > 2 && <span className="px-2 py-2 text-slate-500">...</span>}
          </>
        )}

        {visiblePages.map((page) => (
          <a
            key={page}
            href={buildPageHref(page)}
            onClick={(e) => handleClick(e, page)}
            aria-current={currentPage === page ? 'page' : undefined}
            className={`px-3 md:px-4 py-2 border rounded-md text-sm font-medium transition-colors ${
              currentPage === page
                ? 'bg-emerald-700 border-emerald-700 text-white'
                : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {page}
          </a>
        ))}

        {visiblePages[visiblePages.length - 1] < totalPages && (
          <>
            {visiblePages[visiblePages.length - 1] < totalPages - 1 && (
              <span className="px-2 py-2 text-slate-500">...</span>
            )}
            <a
              href={buildPageHref(totalPages)}
              onClick={(e) => handleClick(e, totalPages)}
              className="px-3 md:px-4 py-2 border rounded-md text-sm font-medium transition-colors bg-white text-slate-700 hover:bg-slate-50"
            >
              {totalPages}
            </a>
          </>
        )}
      </div>

      {currentPage >= totalPages ? (
        <span
          aria-disabled="true"
          className="px-4 py-2 border rounded-md text-sm font-medium opacity-50 bg-gray-100 text-gray-500 cursor-not-allowed"
        >
          Selanjutnya
        </span>
      ) : (
        <a
          href={buildPageHref(currentPage + 1)}
          onClick={(e) => handleClick(e, currentPage + 1)}
          className="px-4 py-2 border rounded-md text-sm font-medium transition-colors bg-white text-slate-700 hover:bg-slate-50"
        >
          Selanjutnya
        </a>
      )}
    </div>
  );
}
