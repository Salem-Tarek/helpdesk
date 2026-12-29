import type { AgentStatus, AgentRoles, AgentStatusFilter, AgentRolesFilter, AgentColumnsProps, Agent } from "../_types";
import type { Column } from "@/components/shared/tables/GenericTable";
import Link from "next/link";
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";
// import {
//     Avatar,
//     AvatarFallback,
//     AvatarImage,
// } from "@/components/ui/avatar"
import { MoreHorizontalIcon, Trash, Pencil, Eye } from "lucide-react";

const statusStyles: Record<AgentStatusFilter, string> = {
    active: "border-green-200 bg-green-50 text-green-700",
    inactive: "border-red-200 bg-red-50 text-red-700",
    all: ''
};

const rolesStyles: Record<AgentRolesFilter, string> = {
    admin: "border-purple-200 bg-purple-100 text-purple-700",
    agent: "border-blue-200 text-blue-700",
    all: ''
};

export const AGENT_STATUSES: {
    value: AgentStatus;
    label: string;
}[] = [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
    ];

export const AGENT_ROLES: {
    value: AgentRoles;
    label: string;
}[] = [
        { value: "admin", label: "Admin" },
        { value: "agent", label: "Agent" },
    ];


export function getAgentsColumns({ onDelete, canManageActions }: AgentColumnsProps): Column<Agent>[] {
    return [
        {
            key: "name",
            header: "Name",
            render: (agent: Agent) => (
                <div className="max-w-xs" >
                    <Link
                        href={`/agents/${agent.id}`}
                        className="group flex items-center gap-2"
                    >
                        {/* <Avatar>
                            <AvatarImage
                                src={agent.avatar || ""}
                                alt="@shadcn"
                            />
                            <AvatarFallback>{agent.name.charAt(0).toUpperCase()}</AvatarFallback>
                        </Avatar> */}
                        <span className="font-medium text-primary group-hover:underline">
                            {agent.name}
                        </span>
                    </Link>
                </div>
            ),
        },
        {
            key: "email",
            header: "Email",
            render: (agent: Agent) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {agent.email}
                    </p>
                </div>
            ),
        },
        {
            key: "phone",
            header: "Phone",
            render: (agent: Agent) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {agent.phone}
                    </p>
                </div>
            ),
        },
        {
            key: "role",
            header: "Role",
            render: (agent: Agent) => (
                <Badge variant="outline" className={`${rolesStyles[agent.role]} capitalize`} >
                    {agent.role}
                </Badge>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (agent: Agent) => (
                <Badge variant="outline" className={`${statusStyles[agent.status]} capitalize`} >
                    {agent.status}
                </Badge>
            ),
        },
        {
            key: "created_at",
            header: "Created",
            render: (agent: Agent) => (
                <span className="whitespace-nowrap text-sm text-slate-600" >
                    {
                        new Intl.DateTimeFormat("en", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        }).format(new Date(agent.created_at))
                    }
                </span>
            ),
        },
        {
            key: "actions",
            header: "",
            render: (agent: Agent) => (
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
                                href={`/agents/${agent.id}`}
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
                                        href={`/agents/${agent.id}/edit`}
                                    >
                                        <Pencil />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    className="cursor-pointer"
                                    variant="destructive"
                                    onClick={() => onDelete(agent)}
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