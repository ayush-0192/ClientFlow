"use client";
import DataTable from "@/component/table/data-table";
import { customerColumns } from "./customer-columns";
import { Customer } from "@/types/customer";

interface customerTableProps {
    data: Customer[];
}

export default function CustomerTable({
    data
}: customerTableProps) {
  
  const customers = useCustomerStore(
    (state) => state.customers
  );

  return (
    <DataTable
      columns={customerColumns}
      data={data}
    />
  );
}