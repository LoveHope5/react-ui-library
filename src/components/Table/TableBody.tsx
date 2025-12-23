import { TableRow } from "./TableRow";
import type { Column } from "./types";

interface TableBodyProps<T> {
  data: T[];
  columns: Column<T>[];
  striped?: boolean;
  onRowClick?: (row: T) => void;
}

export function TableBody<T>({
  data,
  columns,
  striped,
  onRowClick,
}: TableBodyProps<T>) {
  return (
    <tbody>
      {data.map((item, index) => (
        <TableRow
          key={index}
          item={item}
          index={index}
          columns={columns}
          striped={striped}
          onRowClick={onRowClick}
        />
      ))}
    </tbody>
  );
}
