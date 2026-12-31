"use client"

import { CustomerFormValues, customerSchema } from "@/lib/validation/customer-schema";
import { useCustomerStore } from "@/store/customer-store";
import { Customer, CustomerStatus } from "@/types/customer";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import CustomerForm from "./customer-form";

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


    return (
        
        
        <CustomerForm
            register={register}
            onSubmit={handleSubmit(onSubmit)}
            errors={errors}
            onClose={onClose}
            submitLabel="Add Customer"
            isSubmitting={isSubmitting}
        />
    );
  


}