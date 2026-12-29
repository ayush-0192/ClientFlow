export type CustomerStatus = "Active" | "Inactive" | "Pending";

export interface Customer {
    id: string;
    name: string;
    email: string;
    company: string;
    phone: string;
    status: CustomerStatus;
    revenue: string;
    createdAt: Date;
}