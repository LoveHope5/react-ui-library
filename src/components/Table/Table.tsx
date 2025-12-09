import type { TableProps } from "./types";
import { useState, useMemo } from "react";

export function Table({ data, config }: TableProps<T>) {
  const {
    columns,
    onRowClick,
    searchable,
    searchFields,
    sortable,
    className,
    striped,
  } = config;

  //State for sort and search query
  const [search, setSearch] = useState<string>("");
  const [sortField, setSortField] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  //Normalize search fields into array
  const searchKeys: Array<keyof T> = Array.isArray(searchFields)
    ? searchFields
    : searchFields
    ? [searchFields]
    : [];

  //Search Logic (support multiple fields)
  const filteredData = useMemo(() => {
    if (!searchable || searchKeys.length === 0) return data;
    const lower = search.toLowerCase();
    return data.filter((item) => {
      searchKeys.some((field) => {
        const fieldValue = item[field];
        return String(fieldValue).toLowerCase().includes(lower);
      });
    });
  }, [search, searchable, searchKeys, data]);

  //Sort Logic
  const sortedData = useMemo(() => {
    if (!sortable || !sortField) return filteredData;

    return [...filteredData].sort((a, b) => {
      const valueA = a[sortField];
      const ValueB = b[sortField];

      if (valueA < ValueB) return sortOrder === "asc" ? -1 : 1;
      if (valueA > ValueB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortable, sortField, sortOrder]);

  //Handle sort clicks
  const handleSort = (key: string, colSortable?: boolean) => {
    if (!sortable || !colSortable) return;
    if (sortField === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(key as keyof T);
      setSortOrder("asc");
    }
  });

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      {searchable && (
        <div className="mb-3">
          <input
            type="tex"
            placeholder={`Search by ${String(searchFields)}`}
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            className="p-2 border border-gray-300 rounded w-full"
          />
        </div>
      )}
      <table className="min-w-full border-collapse border border-gray-300">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="border border-gray-300 px-4 py-2 text-left bg-gray-100"
              >
                {col.label}
                  {sortable && col.sortable && sortField === col.key && (
                  <span className="ml-1">{sortOrder === "asc" ? "▲" : "▼"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
        {sortedData.map((item, index) => {
            const stripedClass =
              striped && index % 2 === 1 ? "bg-gray-50" : "";

            return (
              <tr
                key={index}
                className={`${stripedClass} ${
                  onRowClick ? "cursor-pointer hover:bg-gray-100" : ""
                }`}
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col) => (
                  <td key={col.key} className="border p-3">
                    {col.render ? col.render(item) : (item as any)[col.key]}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
