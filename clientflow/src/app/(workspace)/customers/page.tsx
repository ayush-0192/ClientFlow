"use client"
import { customers } from "@/data/customers";
import CustomerTable from "@/component/customers/customer-table";

export default function CustomersPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Customers
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage and monitor your customer records.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-900">
          All Customers
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Total {customers.length} customer records
        </p>
      </div>

      <CustomerTable data = {customers}/>
    </div>
  );
}