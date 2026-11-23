"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Ticket,
    Users,
    UserRound,
    UsersRound,
} from "lucide-react";

const navItems = [
    { title: "Tickets", href: "/tickets", icon: Ticket },
    { title: "Customers", href: "/customers", icon: Users },
    { title: "Agents", href: "/agents", icon: UserRound },
    { title: "Teams", href: "/teams", icon: UsersRound },
];

export default function DashboardSidebar({
    collapsed = false,
    onNavigate,
}: {
    collapsed?: boolean;
    onNavigate?: () => void;
}) {
    const pathname = usePathname();

    return (
        <>
            {/* Logo */}
            {!collapsed && (
                <div className="mb-4">
                    <h1 className="text-2xl font-bold text-primary">
                        HelpDesk
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Support Management
                    </p>
                </div>
            )}
            {collapsed && (
                <div className="mb-4">
                    <h1 className="text-2xl text-center font-bold text-primary">
                        HD
                    </h1>
                </div>
            )}

            {/* Navigation */}
            <nav className="space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            title={collapsed ? item.title : undefined}
                            onClick={onNavigate}
                            className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${isActive
                                ? "bg-primary/10 text-primary"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                                } ${collapsed ? "justify-center" : ""}`}
                        >
                            <Icon size={20} className="shrink-0" />

                            {!collapsed && <span>{item.title}</span>}
                        </Link>
                    );
                })}
            </nav>
        </>
    );
}