import type { Column } from "./types";

interface TableHeaderProps<T> {
  columns: Column<T>[];
  sortable?: boolean;
  sortField: keyof T | null;
  sortOrder: "asc" | "desc";
  onSort: (key: keyof T, colSortable?: boolean) => void;
}

export function TableHeader<T>({
  columns,
  sortable,
  sortField,
  sortOrder,
  onSort,
}: TableHeaderProps<T>) {
  return (
    <thead>
      <tr>
        {columns.map((col) => (
          <th
            key={col.key}
            className="border border-gray-300 px-4 py-2 text-left bg-gray-100"
            onClick={() => onSort(col.key as keyof T, col.sortable)}
          >
            {col.label}
            {sortable && col.sortable && sortField === col.key && (
              <span className="ml-1">{sortOrder === "asc" ? "▲" : "▼"}</span>
            )}
          </th>
        ))}
      </tr>
    </thead>
  );
}
