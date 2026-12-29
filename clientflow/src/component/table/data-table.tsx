'use client'
import {
  useTable,
  tableFeatures,
  flexRender,
  type ColumnDef,
  RowData,
} from "@tanstack/react-table";

interface DataTableProps<TData extends RowData> {
    columns: ColumnDef<typeof features, TData>[];
    data: TData[];
}

const features = tableFeatures({});

export default function DataTable<TData extends RowData>({
    columns,
    data,   
}: DataTableProps<TData>) {
    const table = useTable({
        features,
        columns,
        data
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
                  className="border-b border-slate-200 px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500"
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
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