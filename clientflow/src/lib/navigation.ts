import {
  LayoutDashboard,
  Users,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";

export const navigationItems = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Customers",
    href: "/customers",
    icon: Users,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];