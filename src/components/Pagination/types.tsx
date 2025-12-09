export interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  showNumbers?: boolean;
  className?: string;
  currentPage: number;
  onPageChange: (page: number) => void;
}
