"use client";

import type { UseFormRegister, FieldErrors } from "react-hook-form";
import type { CustomerFormValues } from "@/lib/validation/customer-schema";

interface CustomerFormProps {
  register: UseFormRegister<CustomerFormValues>;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  errors: FieldErrors<CustomerFormValues>;
  onClose: () => void;
  submitLabel: string;
  isSubmitting: boolean
}

export default function CustomerForm({
  register,
  onSubmit,
  errors,
  onClose,
  submitLabel,
  isSubmitting
}: CustomerFormProps) {
    const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium">
          Name
        </label>
        <input {...register("name")} className={inputClass} />
        {errors.name && (
          <p className={errorClass}>{errors.name.message}</p>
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
        />
        {errors.email && (
          <p className={errorClass}>{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Company
        </label>
        <input {...register("company")} className={inputClass} />
        {errors.company && (
          <p className={errorClass}>{errors.company.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Phone
        </label>
        <input {...register("phone")} className={inputClass} />
        {errors.phone && (
          <p className={errorClass}>{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Status
        </label>
        <select {...register("status")} className={inputClass}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Pending">Pending</option>
        </select>
        {errors.status && (
          <p className={errorClass}>{errors.status.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Revenue
        </label>
        <input
          {...register("revenue", { valueAsNumber: true })}
          type="number"
          min="0"
          className={inputClass}
        />
        {errors.revenue && (
          <p className={errorClass}>{errors.revenue.message}</p>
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
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700 disabled:opacity-50"
            disabled={isSubmitting}
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}