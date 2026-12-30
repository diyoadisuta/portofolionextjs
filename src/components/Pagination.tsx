'use client';

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  itemLabel?: string;
}

export default function Pagination({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  itemLabel = 'items',
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const getPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: (number | 'ellipsis')[] = [1];

    if (currentPage > 3) {
      pages.push('ellipsis');
    }

    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (currentPage < totalPages - 2) {
      pages.push('ellipsis');
    }

    pages.push(totalPages);
    return pages;
  };

  if (totalItems === 0) return null;

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#0B0D14] border border-[#D8E1EE]/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors ${
              currentPage === 1
                ? 'text-[#8D96A8]/35 cursor-not-allowed'
                : 'text-[#D8E1EE] hover:text-[#38F2FF] hover:bg-[#D8E1EE]/[0.06]'
            }`}
            aria-label="Previous page"
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span className="hidden sm:inline">Prev</span>
          </button>

          <div className="flex items-center gap-1">
            {getPageNumbers().map((page, idx) =>
              page === 'ellipsis' ? (
                <span key={`ellipsis-${idx}`} className="px-2 text-xs text-[#8D96A8]/50 select-none">
                  &hellip;
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  aria-current={currentPage === page ? 'page' : undefined}
                  className={`min-w-[32px] h-8 px-2 rounded-full font-mono text-xs transition-all ${
                    currentPage === page
                      ? 'bg-[#D4FF00] text-[#05060A] font-semibold shadow-[0_0_14px_rgba(212,255,0,0.3)]'
                      : 'text-[#8D96A8] hover:text-[#F4F6FA] hover:bg-[#D8E1EE]/[0.06]'
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors ${
              currentPage === totalPages
                ? 'text-[#8D96A8]/35 cursor-not-allowed'
                : 'text-[#D8E1EE] hover:text-[#38F2FF] hover:bg-[#D8E1EE]/[0.06]'
            }`}
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </nav>
      )}

      <span className="font-mono text-[11px] text-[#8D96A8]/75 uppercase tracking-[0.12em]">
        Showing {startItem}&ndash;{endItem} of {totalItems} {itemLabel}
        {totalPages > 1 ? ` · Page ${currentPage}/${totalPages}` : ''}
      </span>
    </div>
  );
}
