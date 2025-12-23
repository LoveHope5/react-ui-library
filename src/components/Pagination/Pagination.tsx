import type { PaginationProps } from "./types";

export default function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
  onItemsPerPageChange,
  itemsPerPageOptions = [5, 10, 20, 50],
  showNumbers = true,
  className = "",
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const goPrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const goNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      {/* Items per page */}
      {onItemsPerPageChange && (
        <div className="flex items-center gap-2">
          <span className="text-sm">Rows per page:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
            className="border rounded px-2 py-1"
          >
            {itemsPerPageOptions.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        <button onClick={goPrev} disabled={currentPage <= 1}>
          Prev
        </button>

        {showNumbers &&
          pages.map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`px-3 py-1 border ${
                page === currentPage ? "bg-blue-500 text-white" : "bg-white"
              }`}
            >
              {page}
            </button>
          ))}

        <button onClick={goNext} disabled={currentPage >= totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
