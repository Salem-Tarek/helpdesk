import Link from 'next/link'
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";

import { MoreHorizontalIcon, Trash, Pencil, Eye } from "lucide-react";

import type { Team, TeamColumnsProps, TeamStatusFilter, TeamStatus, TeamCategory } from '../_types/index'
import type { Column } from "@/components/shared/tables/GenericTable";

const statusStyles: Record<TeamStatusFilter, string> = {
    active: "border-green-200 bg-green-50 text-green-700",
    inactive: "border-red-200 bg-red-50 text-red-700",
    all: ''
};

export const TEAM_STATUSES: {
    value: TeamStatus;
    label: string;
}[] = [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
    ];

export const TEAM_CATEGORIES: {
    value: TeamCategory;
    label: string;
}[] = [
        { value: "general", label: "General" },
        { value: "technical", label: "Technical" },
        { value: "billing", label: "Billing" },
        { value: "feedback", label: "Feedback" },
    ];

export function getTeamsColumns({ onDelete, canManageActions }: TeamColumnsProps): Column<Team>[] {
    return [
        {
            key: "name",
            header: "Name",
            render: (team: Team) => (
                <div className="max-w-xs" >
                    <Link
                        href={`/teams/${team.id}`}
                        className="font-medium text-primary hover:underline"
                    >
                        {team.name}
                    </Link>
                    <p className="mt-1 truncate text-xs text-[#64748B]" >
                        {team.description}
                    </p>
                </div>
            ),
        },
        {
            key: "agents",
            header: "Agents no.",
            render: (team: Team) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {team.agents?.length || 0}
                    </p>
                </div>
            ),
        },
        {
            key: "category",
            header: "Category",
            render: (team: Team) => (
                <div>
                    <p className="font-medium text-slate-700 capitalize" >
                        {team.category}
                    </p>
                </div>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (team: Team) => (
                <Badge variant="outline" className={`${statusStyles[team.status]} capitalize`} >
                    {team.status}
                </Badge>
            ),
        },
        {
            key: "created_at",
            header: "Created",
            render: (team: Team) => (
                <span className="whitespace-nowrap text-sm text-slate-600" >
                    {
                        new Intl.DateTimeFormat("en", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        }).format(new Date(team.created_at))
                    }
                </span>
            ),
        },
        {
            key: "actions",
            header: "",
            render: (team: Team) => (
                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={
                            <Button variant="ghost" size="icon" className="size-8">
                                <MoreHorizontalIcon />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        }
                    />

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <Link
                                className="flex w-full items-center gap-1"
                                href={`/teams/${team.id}`}
                            >
                                <Eye />
                                View
                            </Link>
                        </DropdownMenuItem>

                        {canManageActions && (
                            <>
                                <DropdownMenuItem>
                                    <Link
                                        className="flex w-full items-center gap-1"
                                        href={`/teams/${team.id}/edit`}
                                    >
                                        <Pencil />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    className="cursor-pointer"
                                    variant="destructive"
                                    onClick={() => onDelete(team)}
                                >
                                    <Trash />
                                    Delete
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];
}
