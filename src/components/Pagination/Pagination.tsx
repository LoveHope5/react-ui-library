import { i } from "framer-motion/client";
import type { PaginationProps } from "./types";

export default function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
  showNumbers,
  className = "",
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const goPrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };
  const goNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };
  return (
    <div className={` flex items-center justify-center space-x-4 ${className}`}>
      <button onClick={() => goPrev()}>Prev</button>
      {showNumbers && (
        <div>
          {pages.map((page, i) => (
            <button key={i} onClick={() => onPageChange(page)} className=``></button>
          ))}
          ;
        </div>
      )}
      <button onClick={() => goNext()}>Next</button>
    </div>
  );
}
