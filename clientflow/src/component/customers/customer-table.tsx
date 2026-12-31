"use client";
import DataTable from "@/component/table/data-table";
import { customerColumns } from "./customer-columns";
import { Customer } from "@/types/customer";
import { useCustomerStore } from "@/store/customer-store";
import { useState } from "react";
import CustomerDialog from "./customer-dialog";

export default function CustomerTable() {

  const customers = useCustomerStore(
    (state) => state.customers
  );

  const[isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const handleAddCustomer = () => {
    setSelectedCustomer(null);
    setIsDialogOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedCustomer(null);
  };

  const columns = customerColumns({
    onEdit: handleEditCustomer,
  });

  return (
    <div className="space-y-5">
      <div className="flex item-center justify-between">
        <h2 className="text-lg font-semibold">All Customers</h2>
        <button
          onClick={handleAddCustomer}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          +Add Customer
        </button>
      </div>

      <DataTable
        columns={columns}
        data={customers}
      />

      <CustomerDialog
        open={isDialogOpen}
        onClose={handleCloseDialog}
        customer={selectedCustomer}
      />
    </div>

    
  );
}