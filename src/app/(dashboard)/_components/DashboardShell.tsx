"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";
import { Spinner } from "@/components/ui/spinner"

import {
    Sheet,
    SheetContent,
} from "@/components/ui/sheet";

export default function DashboardShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { isPending: isFechingUserData, isError, error } = useGetCurrentUser();
    const router = useRouter();

    useEffect(() => {
        if (isError) {
            router.replace("/login");
        }
    }, [isError, router]);

    if (isFechingUserData) {
        return (
            <div className="h-screen flex items-center justify-center">
                <Spinner className="size-8" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <div className="flex min-h-screen">
                {/* Desktop Sidebar */}
                <aside
                    className={`hidden shrink-0 border-r bg-white p-4 transition-all duration-300 md:block ${collapsed ? "w-20" : "w-64"
                        }`}
                >
                    <DashboardSidebar collapsed={collapsed} />
                </aside>

                {/* Main area */}
                <div className="min-w-0 flex-1">
                    <DashboardHeader
                        collapsed={collapsed}
                        setCollapsed={setCollapsed}
                        setMobileOpen={setMobileOpen}
                    />

                    <main className="p-4 md:p-8">
                        {children}
                    </main>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetContent side="left" className="w-64 p-5">
                    <DashboardSidebar
                        onNavigate={() => setMobileOpen(false)}
                    />
                </SheetContent>
            </Sheet>
        </div>
    );
}