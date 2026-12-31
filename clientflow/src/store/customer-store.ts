import { create } from "zustand";
import type { Customer } from "@/types/customer";
import { customers } from "@/data/customers";
import { stat } from "fs";

interface CustomerStore {
  customers: Customer[];
  setCustomers: (customers: Customer[]) => void;
  addCustomer: (customer: Customer) => void;
  updateCustomer: (
    id: string,
    updateCustomer: Partial<Customer>
  ) => void;
}

export const useCustomerStore = create<CustomerStore>()((set) => ({
  customers: customers,

  setCustomers: (customers) => set({ customers }),

  addCustomer: (customers) => 
    set((state) => ({
        customers: [...state.customers, customers],
    })),

    updateCustomer: (id, updatedData) =>
      set((state) => ({
        customers: state.customers.map((customer) =>
          customer.id === id 
            ? {...customer, ...updatedData}
            :customer
        ),
      })),
      
}));

