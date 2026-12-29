"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Ticket,
    Users,
    UserRound,
    UsersRound,
    MonitorActivity,
} from "lucide-react";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";
import { permissions } from "@/config/constants/index";
import type { LucideIcon } from "lucide-react";

type Role = keyof typeof permissions;
type PermissionKey = keyof (typeof permissions)[Role];

type NavItem = {
    title: string;
    href: string;
    icon: LucideIcon;
    permission?: PermissionKey;
};

const navItems: NavItem[] = [
    {
        title: "Dashboard",
        href: "/dashboard",
        icon: MonitorActivity,
    },
    {
        title: "Tickets",
        href: "/tickets",
        icon: Ticket,
        permission: "canViewTickets",
    },
    {
        title: "Customers",
        href: "/customers",
        icon: Users,
        permission: "canViewCustomers",
    },
    {
        title: "Agents",
        href: "/agents",
        icon: UserRound,
        permission: "canViewAgents",
    },
    {
        title: "Teams",
        href: "/teams",
        icon: UsersRound,
        permission: "canViewTeams",
    },
];

export default function DashboardSidebar({
    collapsed = false,
    onNavigate,
}: {
    collapsed?: boolean;
    onNavigate?: () => void;
}) {
    const pathname = usePathname();
    const { data } = useGetCurrentUser();

    const currentRole = data?.user?.role as Role | undefined;

    const visibleItems = navItems.filter((item) =>
        item.permission && currentRole && currentRole in permissions
            ? permissions[currentRole][item.permission]
            : true
    );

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
                {visibleItems.map((item) => {
                    const Icon = item.icon;

                    const isActive =
                        pathname === item.href;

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