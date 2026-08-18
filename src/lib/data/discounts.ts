import type { Discount } from "@/lib/types";
import { daysAgo } from "./seed";

export const discounts: Discount[] = [
  {
    id: "disc-001",
    code: "WELCOME15",
    type: "percentage",
    value: 15,
    minOrder: 0,
    usageLimit: 1000,
    usageCount: 412,
    startsAt: daysAgo(180),
    expiresAt: daysAgo(-180),
    status: "active",
  },
  {
    id: "disc-002",
    code: "FREESHIP",
    type: "free_shipping",
    value: 0,
    minOrder: 75,
    usageLimit: 5000,
    usageCount: 1830,
    startsAt: daysAgo(240),
    expiresAt: daysAgo(-90),
    status: "active",
  },
  {
    id: "disc-003",
    code: "SUMMER25",
    type: "fixed",
    value: 25,
    minOrder: 150,
    usageLimit: 500,
    usageCount: 388,
    startsAt: daysAgo(60),
    expiresAt: daysAgo(-10),
    status: "active",
  },
  {
    id: "disc-004",
    code: "VIP20",
    type: "percentage",
    value: 20,
    minOrder: 200,
    usageLimit: 200,
    usageCount: 61,
    startsAt: daysAgo(30),
    expiresAt: daysAgo(-60),
    status: "active",
  },
  {
    id: "disc-005",
    code: "HOLIDAY10",
    type: "percentage",
    value: 10,
    minOrder: 0,
    usageLimit: 2000,
    usageCount: 2000,
    startsAt: daysAgo(400),
    expiresAt: daysAgo(340),
    status: "expired",
  },
  {
    id: "disc-006",
    code: "LAUNCH30",
    type: "fixed",
    value: 30,
    minOrder: 100,
    usageLimit: 300,
    usageCount: 0,
    startsAt: daysAgo(-10),
    expiresAt: daysAgo(-40),
    status: "scheduled",
  },
];

export function getDiscountByCode(code: string) {
  return discounts.find(
    (d) => d.code.toLowerCase() === code.toLowerCase() && d.status === "active"
  );
}
