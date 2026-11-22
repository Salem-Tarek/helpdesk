"use client";

import { Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardHeader({
    collapsed,
    setCollapsed,
    setMobileOpen,
}: {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    setMobileOpen: (value: boolean) => void;
}) {
    return (
        <header className="flex h-16 items-center border-b bg-white px-4 md:px-6">
            {/* Mobile toggle */}
            <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation"
            >
                <Menu />
            </Button>

            {/* Desktop toggle */}
            <Button
                variant="ghost"
                size="icon"
                className="hidden md:inline-flex"
                onClick={() => setCollapsed(!collapsed)}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>

            {/* <div className="ml-3 text-sm font-medium text-slate-600">
                HelpDesk
            </div> */}
        </header>
    );
}