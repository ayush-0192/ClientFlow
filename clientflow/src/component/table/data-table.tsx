'use client'
import { Fragment } from "react";
import {
  useTable,
  tableFeatures,
  flexRender,
  type ColumnDef,
  RowData,
  createSortedRowModel,
  rowSortingFeature,
  sortFns,
  rowPaginationFeature,
  createPaginatedRowModel,
  columnFilteringFeature,
  globalFilteringFeature,
  filterFn_includesString,
  createFilteredRowModel,
  columnVisibilityFeature,
  rowSelectionFeature,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<typeof features, TData>[];
    data: TData[];
}

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  rowSelectionFeature,
  columnVisibilityFeature,

  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filteredRowModel: createFilteredRowModel(),

  sortFns,
  filterFns: {
    includesString:filterFn_includesString,
  }
});

export default function DataTable<TData extends RowData>({
    columns,
    data,   
}: DataTableProps<TData>) {
    const table = useTable({
        features,
        columns,
        data,
        enableSortingRemoval: true,
        globalFilterFn: "includesString",
    });



return (
  <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
    {/* Global Search */}
    <div className="flex items-center justify-between border-b border-gray-200 p-4">
      <input
        type="text"
        placeholder="Search customers..."
        value={table.state.globalFilter ?? ""}
        onChange={(e) => table.setGlobalFilter(e.target.value)}
        className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
      />

      {table.state.globalFilter && (
        <button
          onClick={() => table.setGlobalFilter("")}
          className="ml-3 text-sm text-gray-500 hover:text-gray-900"
        >
          Clear
        </button>
      )}

      <details className="relative">
        <summary className="cursor-pointer rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700">
          Columns
        </summary>

        <div className="absolute right-0 z-20 mt-2 w-52 rounded-lg border border-slate-200 bg-white p-3 shadow-lg">
          <p className="mb-2 text-xs font-semibold uppercase text-slate-500">
            Toggle columns
          </p>

          {table.getAllLeafColumns().map((column) => (
            <label
              key={column.id}
              className="flex items-center gap-2 py-2 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={column.getIsVisible()}
                disabled={!column.getCanHide()}
                onChange={column.getToggleVisibilityHandler()}
              />

                {column.id}
            </label>
          ))}
        </div>
      </details>

      {/* Row Selection Actions */}
      {table.getSelectedRowModel().rows.length > 0 && (
        <div className="flex items-center justify-between border-b border-slate-200 bg-blue-50 px-4 py-3">
          <span className="p-2 text-sm font-medium text-blue-700">
            {table.getSelectedRowModel().rows.length} customers selected
          </span>

          <button
            onClick={() => table.resetRowSelection()}
            className="rounded-md border border-blue-200 bg-white px-3 py-1.5 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100"
          >
            Deselect all
          </button>
        </div>
      )}
    </div>

    {/* Customer Table */}
    <table className="w-full min-w-[900px] border-collapse text-left text-sm">
      <thead className="bg-slate-50">
        {table.getHeaderGroups().map((headerGroup) => (
          <Fragment key={headerGroup.id}>
            {/* Column Headers with Sorting */}
            <tr>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="whitespace-nowrap px-6 py-4 text-left text-xs font-semibold uppercase text-slate-500"
                >
                  {header.isPlaceholder ? null : (
                    <div
                      onClick={header.column.getToggleSortingHandler()}
                      className={`flex items-center gap-2 ${
                        header.column.getCanSort()
                          ? "cursor-pointer select-none hover:text-blue-600"
                          : ""
                      }`}
                    >
                      <table.FlexRender header={header} />

                      {header.column.getCanSort() && (
                        <>
                          {header.column.getIsSorted() === "asc" && (
                            <ArrowUp className="h-4 w-4 text-blue-600" />
                          )}

                          {header.column.getIsSorted() === "desc" && (
                            <ArrowDown className="h-4 w-4 text-blue-600" />
                          )}

                          {!header.column.getIsSorted() && (
                            <ArrowUpDown className="h-4 w-4 text-slate-400" />
                          )}
                        </>
                      )}
                    </div>
                  )}
                </th>
              ))}
            </tr>

            {/* Column Filtering Row */}
            <tr className="bg-white">
              {headerGroup.headers.map((header) => {
                const column = header.column;

                return (
                  <th key={header.id} className="px-4 pb-3">
                    {column.getCanFilter() ? (
                      <input
                        type="text"
                        placeholder={`Filter ${String(column.id)}...`}
                        value={(column.getFilterValue() as string) ?? ""}
                        onChange={(e) =>
                          column.setFilterValue(e.target.value)
                        }
                        className="w-full min-w-20 rounded-md border border-slate-200 px-2 py-1.5 text-xs font-normal outline-none focus:border-blue-500"
                      />
                    ) : null}
                  </th>
                );
              })}
            </tr>
          </Fragment>
        ))}
      </thead>

      {/* Table Body */}
      <tbody className="divide-y divide-slate-100">
        {table.getRowModel().rows.map((row) => (
          <tr
            key={row.id}
            className="transition-colors hover:bg-slate-50"
          >
            {row.getVisibleCells().map((cell) => (
              <td
                key={cell.id}
                className="whitespace-nowrap px-5 py-4 text-sm text-slate-600"
              >
                <table.FlexRender cell={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>

    {/* Pagination */}
    <div className="flex items-center justify-between border-t px-4 py-3">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>Rows per page</span>

        <select
          value={table.state.pagination.pageSize}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          className="rounded-md border px-2 py-1"
        >
          {[5, 10, 20, 50, 100].map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-3 text-sm">
        <span>
          Page {table.state.pagination.pageIndex + 1} of{" "}
          {table.getPageCount()}
        </span>

        <button
          onClick={() => table.firstPage()}
          disabled={!table.getCanPreviousPage()}
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          First
        </button>

        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

        <button
          onClick={() => table.lastPage()}
          disabled={!table.getCanLastPage()}
          className="rounded border px-3 py-1 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Last
        </button>
      </div>
    </div>
  </div>
);

}