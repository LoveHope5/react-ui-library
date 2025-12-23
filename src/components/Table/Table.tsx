import { useMemo, useState } from "react";
import type { TableProps } from "./types";
import { TableHeader } from "./TableHeader";
import { TableBody } from "./TableBody";
import Pagination from "../pagination/Pagination";

export function Table<T>({ data, config }: TableProps<T>) {
  const {
    columns,
    onRowClick,
    searchable,
    searchFields,
    sortable,
    className,
    striped,
  } = config;

  const [search, setSearch] = useState<string>("");
  const [sortField, setSortField] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const [itemsPerPage, setItemsPerPage] = useState<number>(10);

  // Normalize search fields
  const searchKeys: Array<keyof T> = Array.isArray(searchFields)
    ? (searchFields as Array<keyof T>)
    : searchFields
    ? ([searchFields] as Array<keyof T>)
    : [];

  // SEARCH
  const filteredData = useMemo(() => {
    if (!searchable || searchKeys.length === 0) return data;

    const lower = search.toLowerCase();

    return data.filter((item) =>
      searchKeys.some((key) => String(item[key]).toLowerCase().includes(lower))
    );
  }, [data, search, searchable, searchKeys]);

  // SORT
  const sortedData = useMemo(() => {
    if (!sortable || !sortField) return filteredData;

    return [...filteredData].sort((a, b) => {
      const A = a[sortField];
      const B = b[sortField];

      if (A < B) return sortOrder === "asc" ? -1 : 1;
      if (A > B) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortable, sortField, sortOrder]);

  // PAGINATION
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sortedData.slice(start, start + itemsPerPage);
  }, [sortedData, currentPage, itemsPerPage]);

  // SORT HANDLER
  const handleSort = (key: keyof T, colSortable?: boolean) => {
    if (!sortable || !colSortable) return;

    if (sortField === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(key);
      setSortOrder("asc");
    }
    setCurrentPage(1);
  };

  return (
    <div className={`w-full ${className ?? ""}`}>
      {searchable && (
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search..."
          className="mb-3 p-2 border rounded w-full"
        />
      )}

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300">
          <TableHeader
            columns={columns}
            sortable={sortable}
            sortField={sortField}
            sortOrder={sortOrder}
            onSort={handleSort}
          />

          <TableBody
            data={paginatedData}
            columns={columns}
            striped={striped}
            onRowClick={onRowClick}
          />
        </table>
      </div>
      {sortedData.length > itemsPerPage && (
        <Pagination
          totalItems={sortedData.length}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(size) => {
            setItemsPerPage(size);
            setCurrentPage(1);
          }}
        />
      )}
    </div>
  );
}
