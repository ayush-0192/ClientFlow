import z from "zod";

export const customerSchema = z.object({
    name: z.string().trim().min(2,"Name must contain atleast 2 character"),
    email: z.string().trim().email("Enter valid email address"),
    company: z.string().trim().min(2,"Company name is required"),
    phone: z.string().min(7, "Enter valid phone number").max(20,"Phone number is too long"),
    status: z.enum(["Active","Inactive","Pending"]),
    revenue: z.number().min(0, "Revenue cannot be negative"),
})

export type CustomerFormValues = z.infer<typeof customerSchema>;