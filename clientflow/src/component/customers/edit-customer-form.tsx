"use client"

import { CustomerFormValues, customerSchema } from "@/lib/validation/customer-schema";
import { useCustomerStore } from "@/store/customer-store";
import { Customer } from "@/types/customer"
import { da } from "@faker-js/faker";
import { zodResolver } from "@hookform/resolvers/zod";
import { stat } from "fs";
import { resetKnownRoutes } from "next/dist/client/components/segment-cache/optimistic-routes";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomerForm from "./customer-form";

interface EditCustomerFormProps {
    customer: Customer;
    onClose: () => void;
}

export default function EditCustomerForm({
    customer,
    onClose
}: EditCustomerFormProps) {
    const updateCustomer = useCustomerStore(
        (state) => state.updateCustomer
    );

    const {
        register,
        handleSubmit,
        reset,
        formState:{errors,isSubmitting}
    } = useForm<CustomerFormValues>({
        resolver: zodResolver(customerSchema),
        defaultValues: {
            name: customer.name,
            email: customer.email,
            company: customer.company,
            phone: customer.phone,
            status: customer.status,
            revenue: customer.revenue,
        },
    });

    /*
    useEffect(() => {
        reset({
            name: customer.name,
            email: customer.email,
            company: customer.company,
            phone: customer.phone,
            status: customer.status,
            revenue: customer.revenue,
        });
    },[customer, reset]);
    */

    const onSubmit = (data: CustomerFormValues) => {
        updateCustomer(customer.id, data);
        onClose();
    };

    return (
        
        <CustomerForm
            register={register}
            errors={errors}
            onSubmit={handleSubmit(onSubmit)}
            onClose={onClose}
            submitLabel="Save Changes"
            isSubmitting={isSubmitting}
        />
    );

    
}