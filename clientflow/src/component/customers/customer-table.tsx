"use client";
import DataTable from "@/component/table/data-table";
import { customerColumns } from "./customer-columns";
import { Customer } from "@/types/customer";
import { useCustomerStore } from "@/store/customer-store";
import { useState } from "react";
import CustomerDialog from "./customer-dialog";

interface customerTableProps {
    data: Customer[];
}

export default function CustomerTable({
    data
}: customerTableProps) {

  const[isDialogOpen, setIsDialogOpen] = useState(false);

  const customers = useCustomerStore(
    (state) => state.customers
  );

  return (
    <div className="space-y-5">
      <div className="flex item-center justify-between">
        <h2 className="text-lg font-semibold">All Customers</h2>
        <button
          onClick={()=>setIsDialogOpen(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          +Add Customer
        </button>
      </div>

      <DataTable
        columns={customerColumns}
        data={data}
      />

      <CustomerDialog
        open={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
      />
    </div>

    
  );
}