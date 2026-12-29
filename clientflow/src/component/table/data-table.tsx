'use client'
import {
  useTable,
  tableFeatures,
  flexRender,
  type ColumnDef,
  RowData,
  createSortedRowModel,
  rowSortingFeature,
  sortFns,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<typeof features, TData>[];
    data: TData[];
}

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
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
    });

     return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">

        {/* Header */}
        <thead className="bg-slate-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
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
          ))}
        </thead>

        {/* Body */}
        <tbody className="divide-y divide-slate-100">
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="transition-colors hover:bg-slate-50"
            >
              {row.getAllCells().map((cell) => (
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
    </div>
  );
}