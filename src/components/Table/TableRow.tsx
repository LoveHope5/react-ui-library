import type { Column } from "./types";

interface TabbleRowProps<T> {
  item: T;
  columns: Column<T>[];
  onRowClick?: (row: T) => void;
  index: number;
  striped?: boolean;
}

export function TableRow<T>({
  item,
  columns,
  onRowClick,
  index,
  striped,
}: TabbleRowProps<T>) {
  const stripedClass = striped && index % 2 === 1 ? "bg-gray-50" : "";
  return (
    <tr
      className={`${stripedClass} ${
        onRowClick ? "cursor-pointer hover:bg-gray-100" : ""
      }`}
      onClick={() => onRowClick?.(item)}
    >
      {columns.map((col) => (
        <td className="px-4 py-2 border-b border-gray-200">
          {col.render ? col.render(item) : (item as any)[col.key]}
        </td>
      ))}
    </tr>
  );
}
