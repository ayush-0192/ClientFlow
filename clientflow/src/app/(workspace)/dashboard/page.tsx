import {
  Users,
  UserCheck,
  UserX,
  IndianRupee,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";

const stats = [
  {
    title: "Total Customers",
    value: "2,450",
    change: "+12.5%",
    description: "from last month",
    icon: Users,
    positive: true,
  },
  {
    title: "Active Customers",
    value: "1,840",
    change: "+8.2%",
    description: "from last month",
    icon: UserCheck,
    positive: true,
  },
  {
    title: "Inactive Customers",
    value: "320",
    change: "-3.1%",
    description: "from last month",
    icon: UserX,
    positive: true,
  },
  {
    title: "Total Revenue",
    value: "₹8,45,000",
    change: "+15.8%",
    description: "from last month",
    icon: IndianRupee,
    positive: true,
  },
];

const activities = [
  {
    name: "Rahul Sharma",
    action: "joined as a new customer",
    time: "10 minutes ago",
    initials: "RS",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Priya Verma",
    action: "updated customer details",
    time: "1 hour ago",
    initials: "PV",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Amit Kumar",
    action: "completed a purchase",
    time: "3 hours ago",
    initials: "AK",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    name: "Sneha Patel",
    action: "became an active customer",
    time: "5 hours ago",
    initials: "SP",
    color: "bg-orange-100 text-orange-700",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Overview
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Welcome back! Here's what's happening with your business.
          </p>
        </div>

        <button className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700">
          + Add Customer
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="rounded-lg bg-blue-50 p-2.5">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
              </div>

              <div className="mt-4">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  {stat.value}
                </h2>

                <div className="mt-2 flex items-center gap-1.5 text-xs">
                  {stat.positive ? (
                    <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-600" />
                  )}

                  <span className="font-semibold text-emerald-600">
                    {stat.change}
                  </span>

                  <span className="text-slate-400">
                    {stat.description}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Revenue placeholder */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Revenue Overview
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Revenue performance over time
              </p>
            </div>

            <button className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
              Last 7 days
            </button>
          </div>

          <div className="mt-6 flex h-64 items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50">
            <p className="text-sm text-slate-400">
              Revenue chart will be implemented in Phase 5
            </p>
          </div>
        </div>

        {/* Recent activity */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Recent Activity
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Latest customer updates
              </p>
            </div>

            <button
              aria-label="More activity options"
              className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 space-y-6">
            {activities.map((activity) => (
              <div
                key={activity.name}
                className="flex items-start gap-3"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${activity.color}`}
                >
                  {activity.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">
                      {activity.name}
                    </span>{" "}
                    {activity.action}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Customer Management
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage and track your customer records.
            </p>
          </div>

          <Users className="h-6 w-6 text-slate-400" />
        </div>

        <div className="mt-5 rounded-lg bg-slate-50 p-8 text-center">
          <Users className="mx-auto h-8 w-8 text-slate-400" />

          <p className="mt-3 text-sm font-medium text-slate-700">
            Your customer table is coming next
          </p>

          <p className="mt-1 text-xs text-slate-400">
            We will implement the advanced TanStack Table in Phase 2.
          </p>
        </div>
      </div>
    </div>
  );
}