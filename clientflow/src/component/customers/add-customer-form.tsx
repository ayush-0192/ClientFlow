"use client"

import { useCustomerStore } from "@/store/customer-store";
import { Customer, CustomerStatus } from "@/types/customer";
import { eventNames } from "process";
import React, { useState } from "react";
import { email } from "zod";

interface AddCustomerFromProps {
    onClose: () => void;
}

export default function AddCustomerForm({
    onClose
}:AddCustomerFromProps) {
    const addCustomer = useCustomerStore(
        (state) => state.addCustomer
    );

    const[formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        phone: "",
        status: "Pending" as CustomerStatus,
        revenue: "0",
    });

    const handleChanges = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const {name, value} = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const newCustomer: Customer = {
            id: `CUS-${crypto.randomUUID()}`,
            name: formData.name.trim(),
            email: formData.email.trim(),
            company: formData.company.trim(),
            phone: formData.phone.trim(),
            status: formData.status,
            revenue: Number(formData.revenue),
            createdAt: new Date(),
        };

        addCustomer(newCustomer);
        onClose();
    };


    const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500";

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-1 block text-sm font-medium">
                    Name
                </label>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChanges}
                    required
                    className={inputClass}
                    placeholder="Customer name"
                />
            </div>
            <div>
                <label className="mb-1 block text-sm font-medium">
                    Email
                </label>
                <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChanges}
                    required
                    className={inputClass}
                    placeholder="customer@example.com"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Company
                </label>
                <input
                    name="company"
                    value={formData.company}
                    onChange={handleChanges}
                    required
                    className={inputClass}
                    placeholder="Company name"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Phone
                </label>
                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChanges}
                    required
                    className={inputClass}
                    placeholder="Phone number"
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Status
                </label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChanges}
                    className={inputClass}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Pending">Pending</option>
                </select>
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Revenue
                </label>
                <input
                    name="revenue"
                    type="number"
                    min="0"
                    value={formData.revenue}
                    onChange={handleChanges}
                    required
                    className={inputClass}
                />
            </div>

            <div className="flex justify-end gap-3 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="rounded-lg border px-4 py-2 text-sm"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
                >
                    Add Customer
                </button>
            </div>

        </form>
    );


}