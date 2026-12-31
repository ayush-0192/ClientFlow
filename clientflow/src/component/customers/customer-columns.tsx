import type { ColumnDef } from "@tanstack/react-table";
import type { Customer } from "@/types/customer";
import { tableFeatures,rowSortingFeature, createSortedRowModel, sortFns, createPaginatedRowModel, rowPaginationFeature, columnFilteringFeature, globalFilteringFeature, filterFn_includesString, createFilteredRowModel, columnVisibilityFeature, rowSelectionFeature } from "@tanstack/react-table";
import { Pencil } from "lucide-react";

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  columnFilteringFeature,
  globalFilteringFeature,
  columnVisibilityFeature,
  rowSelectionFeature,

  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filteredRowModel: createFilteredRowModel(),

  sortFns,
  filterFns: {
      includesString:filterFn_includesString,
  }
});

interface CustomerColumnsProps {
  onEdit: (customer: Customer) => void;
}

export const customerColumns = ({onEdit}:CustomerColumnsProps): ColumnDef<
  typeof features,
  Customer
>[] => [

 {
    id: "select",
    header: ({ table }) => (
      <input
        type="checkbox"
        aria-label="Select all customers on this page"
        checked={table.getIsAllPageRowsSelected()}
        onChange={table.getToggleAllPageRowsSelectedHandler()}
        className="h-4 w-4 cursor-pointer rounded border-slate-300"
      />
    ),
    cell: ({ row }) => (
      <input
        type="checkbox"
        aria-label={`Select row ${row.id}`}
        checked={row.getIsSelected()}
        disabled={!row.getCanSelect()}
        onChange={row.getToggleSelectedHandler()}
        className="h-4 w-4 cursor-pointer rounded border-slate-300"
      />
    ),
    enableSorting: false,
    enableColumnFilter: false,
    enableGlobalFilter: false,
    enableHiding: false,
  },
  
  {
    accessorKey: "id",
    header: "Customer ID",
    enableSorting: true,
    filterFn: "includesString",
  },
  
  {
    accessorKey: "name",
    header: "Customer",
    enableSorting: true,
    filterFn: "includesString",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <span className="font-semibold text-slate-900">
          {row.original.name}
        </span>
        <span className="text-xs text-slate-500">
          {row.original.email}
        </span>
      </div>
    ),
  },
  
  {
    accessorKey: "company",
    header: "Company",
    enableSorting: true,
    filterFn: "includesString",
  },
  
  {
    accessorKey: "phone",
    header: "Phone",
    enableSorting: true,
    filterFn: "includesString",
  },
  
  {
    accessorKey: "status",
    header: "Status",
    enableSorting: true,
    filterFn: "includesString",
    cell: ({ row }) => {
      const status = row.original.status;

      const styles = {
        Active: "bg-emerald-50 text-emerald-700",
        Inactive: "bg-slate-100 text-slate-600",
        Pending: "bg-amber-50 text-amber-700",
      };

      return (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}
        >
          {status}
        </span>
      );
    },
  },
  
  {
    accessorKey: "revenue",
    header: "Revenue",
    enableSorting: true,
    filterFn: "includesString",
    cell: ({ getValue }) => (
      <span className="font-medium text-slate-800">
        {new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(getValue<number>())}
      </span>
    ),
  },
  
  {
    accessorKey: "createdAt",
    header: "Created At",
    enableSorting: true,
    filterFn: "includesString",
    cell: ({ row }) => (
      <span className="text-slate-600">
        {row.original.createdAt.toLocaleDateString("en-IN")}
      </span>
    ),
  },

  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,

    cell: ({ row }) => {
      return (
        <button
          type="button"
          onClick={() => onEdit(row.original)}
          className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-blue-600"
          aria-label={`Edit ${row.original.name}`}
        >
          <Pencil size={16} />
        </button>
      );
    },
  },
];