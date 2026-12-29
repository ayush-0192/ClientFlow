import type { ColumnDef } from "@tanstack/react-table";
import type { Customer } from "@/types/customer";
import { tableFeatures } from "@tanstack/react-table";

const features = tableFeatures({});

export const customerColumns: ColumnDef<
  typeof features,
  Customer
>[] = [
  {
    accessorKey: "id",
    header: "Customer ID",
  },
  {
    accessorKey: "name",
    header: "Customer",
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
  },
  {
    accessorKey: "phone",
    header: "Phone",
  },
  {
    accessorKey: "status",
    header: "Status",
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
    cell: ({ row }) => (
      <span className="text-slate-600">
        {row.original.createdAt.toLocaleDateString("en-IN")}
      </span>
    ),
  },
];