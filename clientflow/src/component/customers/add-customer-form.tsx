"use client"

import { CustomerFormValues, customerSchema } from "@/lib/validation/customer-schema";
import { useCustomerStore } from "@/store/customer-store";
import { Customer, CustomerStatus } from "@/types/customer";
import { zodResolver } from "@hookform/resolvers/zod";
import { eventNames } from "process";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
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

    const {
        register,
        handleSubmit,
        formState: {errors,isSubmitting}
    } = useForm<CustomerFormValues>({
        resolver: zodResolver(customerSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            phone: "",
            status: "Pending",
            revenue: 0
        }
    });

    const onSubmit = (data: CustomerFormValues) => {
        const newCustomer: Customer = {
            id: `CUS-${crypto.randomUUID()}`,
            ...data,
            createdAt: new Date(),
        };

        addCustomer(newCustomer);
        onClose();
    }

    const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500";

    const errorClass = "mt-1 text-xs text-red-500"

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
        >
            <div>
                <label className="mb-1 block text-sm font-medium">
                    Name
                </label>

                <input
                {...register("name")}
                    className={inputClass}
                    placeholder="Customer name"
                />

                {errors.name && (
                <p className={errorClass}>
                    {errors.name.message}
                </p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Email
                </label>

                <input
                {...register("email")}
                    type="email"
                    className={inputClass}
                    placeholder="customer@example.com"
                />

                {errors.email && (
                <p className={errorClass}>
                    {errors.email.message}
                </p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Company
                </label>

                <input
                {...register("company")}
                    className={inputClass}
                    placeholder="Company name"
                />

                {errors.company && (
                <p className={errorClass}>
                    {errors.company.message}
                </p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Phone
                </label>

                <input
                {...register("phone")}
                    className={inputClass}
                    placeholder="Phone number"
                />

                {errors.phone && (
                <p className={errorClass}>
                    {errors.phone.message}
                </p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Status
                </label>

                <select
                    {...register("status")}
                    className={inputClass}
                >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Pending">Pending</option>
                </select>

                {errors.status && (
                <p className={errorClass}>
                    {errors.status.message}
                </p>
                )}
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium">
                    Revenue
                </label>

                <input
                    {...register("revenue", {
                        valueAsNumber: true,
                    })}
                    type="number"
                    min="0"
                    className={inputClass}
                />

                {errors.revenue && (
                <p className={errorClass}>
                    {errors.revenue.message}
                </p>
                )}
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
                    disabled={isSubmitting}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
                >
                    Add Customer
                </button>
            </div>
        </form>
  );


}