'use client';

import { motion } from 'framer-motion';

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

  // Build compact page number list with ellipsis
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
    <div className="mt-14 flex flex-col items-center gap-4">
      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="inline-flex items-center gap-1.5 sm:gap-2 p-2 rounded-2xl glass-panel border border-white/10 shadow-xl"
        >
          {/* Previous Button */}
          <motion.button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            whileHover={currentPage === 1 ? undefined : { scale: 1.05 }}
            whileTap={currentPage === 1 ? undefined : { scale: 0.95 }}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              currentPage === 1
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-gray-300 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-purple-500/30'
            }`}
            aria-label="Previous page"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span className="hidden sm:inline">Prev</span>
          </motion.button>

          {/* Page Numbers */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {getPageNumbers().map((page, idx) =>
              page === 'ellipsis' ? (
                <span
                  key={`ellipsis-${idx}`}
                  className="px-2 py-2 text-xs text-slate-500 select-none"
                >
                  ...
                </span>
              ) : (
                <motion.button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.94 }}
                  aria-current={currentPage === page ? 'page' : undefined}
                  className={`min-w-[36px] h-9 px-2.5 rounded-xl text-xs font-bold transition-all ${
                    currentPage === page
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-slate-700'
                  }`}
                >
                  {page}
                </motion.button>
              )
            )}
          </div>

          {/* Next Button */}
          <motion.button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            whileHover={currentPage === totalPages ? undefined : { scale: 1.05 }}
            whileTap={currentPage === totalPages ? undefined : { scale: 0.95 }}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
              currentPage === totalPages
                ? 'text-slate-600 cursor-not-allowed'
                : 'text-gray-300 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-purple-500/30'
            }`}
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </motion.button>
        </nav>
      )}

      <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">
        Showing {startItem}–{endItem} of {totalItems} {itemLabel}
        {totalPages > 1 ? ` · Page ${currentPage} of ${totalPages}` : ''}
      </span>
    </div>
  );
}
