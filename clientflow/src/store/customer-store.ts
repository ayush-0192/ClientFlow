import { create } from "zustand";
import type { Customer } from "@/types/customer";
import { customers } from "@/data/customers";

interface CustomerStore {
  customers: Customer[];
  setCustomers: (customers: Customer[]) => void;
  addCustomer: (customer: Customer) => void;
}

export const useCustomerStore = create<CustomerStore>()((set) => ({
  customers: customers,

  setCustomers: (customers) => set({ customers }),

  addCustomer: (customers) => 
    set((state) => ({
        customers: [...state.customers, customers],
    })),
}));

