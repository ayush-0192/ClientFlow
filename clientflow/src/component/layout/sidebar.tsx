"use-client"
import { usePathname } from "next/navigation";
import Link from "next/link";
import {X, UsersRound} from "lucide-react";
import {navigationItems} from "@/lib/navigation";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({
    isOpen,
    onClose
}: SidebarProps) {
    const pathname = usePathname();

    return (
        <>
            {isOpen && (
                <div
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
                isOpen ? "translate-x-0" : "-translate-x-full"
                }`}
            >
                <div className="flex h-16 items-center justify-between border-b border-slate-200 px-6">
                    <Link
                        href="/dashboard"
                        onClick={onClose}
                        className="flex items-center gap-3"
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
                            <UsersRound className="h-5 w-5 text-white" />
                        </div>

                        <span className="text-xl font-bold tracking-tight text-slate-900">
                            ClientFlow
                        </span>
                    </Link>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                    {/* Navigation */}
                <nav className="flex-1 space-y-1 px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Workspace
                    </p>
                    {navigationItems.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                        pathname === item.href ||
                        (item.href !== "/dashboard" &&
                        pathname.startsWith(`${item.href}/`));

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={onClose}
                                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                                isActive
                                ? "bg-blue-50 text-blue-700"
                                :  "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                }`}
                            >
                                <Icon className="h-5 w-5 shrink-0" />

                                <span>{item.title}</span>
                            </Link>
                        );
                    })}
                </nav>
                {/* Bottom section */}
                <div className="border-t border-slate-200 p-4">
                    <div className="rounded-xl bg-slate-50 p-4">
                        <p className="text-sm font-semibold text-slate-900">
                            ClientFlow Pro
                        </p>

                        <p className="mt-1 text-xs leading-5 text-slate-500">
                            Manage your customers and grow your business.
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}