export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (item: T) => React.ReactNode;
}
export interface TableConfig {
  columns: Column<T>[];
  onRowClick?: (item: T) => void;
  searchable?: boolean;
  searchFields?: keyof T | Array<keyof T>;
  sortable?: boolean;
  className?: string;
  striped?: boolean;
}
export interface TableProps<T> {
  data: T[];
  config: TableConfig;
}
