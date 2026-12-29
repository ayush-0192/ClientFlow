import { faker } from "@faker-js/faker";
import type { Customer, CustomerStatus } from "@/types/customer";

const statuses: CustomerStatus[] = [
  "Active",
  "Inactive",
  "Pending",
];

export const customers: Customer[] = Array.from(
  { length: 1000 },
  (_, index) => ({
    id: `CUS-${String(index + 1).padStart(4, "0")}`,
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    company: faker.company.name(),
    phone: faker.phone.number(),
    status: faker.helpers.arrayElement(statuses),
    revenue: faker.number.int({ min: 1000, max: 100000 }),
    createdAt: faker.date.past(),
  })
);