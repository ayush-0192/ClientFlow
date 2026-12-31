import { Customer } from "@/types/customer";
import AddCustomerForm from "./add-customer-form";
import EditCustomerForm from "./edit-customer-form";

interface CustomerDialogProps {
    open: boolean;
    onClose: () => void;
    customer: Customer | null
}
export default function CustomerDialog({
    open,
    onClose,
    customer
}: CustomerDialogProps) {
    if(!open) return null;

    return (

        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 cursor-default"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="customer-dialog-title"
                className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <h2
                    id="customer-dialog-title"
                    className="mb-5 text-xl font-semibold text-gray-900"
                >
                    Add Customer
                </h2>

                {customer ? (
                    <EditCustomerForm
                        customer={customer}
                        onClose={onClose}
                    />
                    ) : (
                    <AddCustomerForm onClose={onClose} />
                )};

            </div>

        </div>
    );
}