"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut, Loader2, Menu, PanelLeftClose, PanelLeftOpen, User } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGetCurrentUser, useLogout } from "@/app/(auth)/_hooks/useAuth";
import { useToast } from "@/hooks/useToast";

export default function DashboardHeader({
    collapsed,
    setCollapsed,
    setMobileOpen,
}: {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    setMobileOpen: (value: boolean) => void;
}) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data } = useGetCurrentUser();
    const { mutate: logoutUser, isPending: isLoggingOut } = useLogout();
    const userName = data?.user.name;
    const { showSuccessToaster, showErrorToaster } = useToast();

    const handleLogout = () => {
        logoutUser(undefined, {
            onSuccess: (res) => {
                queryClient.clear();
                showSuccessToaster(res.message);
                router.replace("/login");
            },
            onError: (error) => {
                showErrorToaster(error.message);
            },
        });
    };

    return (
        <header className="flex items-center border-b bg-white justify-between px-4 py-2">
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

            <DropdownMenu>
                <DropdownMenuTrigger
                    render={
                        <Button disabled={isLoggingOut} variant="outline" className="gap-2 px-2!" aria-label="Open account menu" title={userName}>
                            {isLoggingOut ? <Loader2 className="animate-spin" /> : <User />}
                            {userName ? (
                                <span className="max-w-[150px] max-md:max-w-[100px] truncate">{userName}</span>
                            ) : null}
                        </Button>
                    }
                />
                <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                        <Link className="flex w-full items-center gap-1 pointer-events-none" href="/profile">
                            <User />
                            Profile
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        className="cursor-pointer"
                        variant="destructive"
                        disabled={isLoggingOut}
                        onClick={handleLogout}
                    >
                        {isLoggingOut ? <Loader2 className="animate-spin" /> : <LogOut />}
                        Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </header>
    );
}