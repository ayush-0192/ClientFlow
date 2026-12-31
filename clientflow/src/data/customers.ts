import { faker } from "@faker-js/faker";
import type { Customer, CustomerStatus } from "@/types/customer";

const seededFaker = faker;

seededFaker.seed(12345);

const statuses: CustomerStatus[] = [
  "Active",
  "Inactive",
  "Pending",
];

export const customers: Customer[] = Array.from(
  { length: 1000 },
  (_, index) => ({
    id: `CUS-${String(index + 1).padStart(4, "0")}`,
    name: seededFaker.person.fullName(),
    email: seededFaker.internet.email().toLowerCase(),
    company: seededFaker.company.name(),
    phone: seededFaker.phone.number(),
    status: seededFaker.helpers.arrayElement(statuses),
    revenue: seededFaker.number.int({
      min: 1000,
      max: 100000,
    }),
    createdAt: seededFaker.date.past(),
  })
);