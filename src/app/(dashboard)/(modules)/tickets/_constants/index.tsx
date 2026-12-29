import type { TicketStatus, TicketPriority, Ticket, TicketStatusFilter, TicketPriorityFilter, TicketColumnsProps } from "../_types";
import type { Column } from "@/components/shared/tables/GenericTable";

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";

import Link from "next/link";
// import { useRouter } from "next/navigation";
import { MoreHorizontalIcon, Trash, Pencil, Eye } from "lucide-react";

const statusStyles: Record<TicketStatusFilter, string> = {
    open: "border-blue-200 bg-blue-50 text-blue-700",
    in_progress: "border-amber-200 bg-amber-50 text-amber-700",
    closed: "border-green-200 bg-green-50 text-green-700",
    all: ''
};

const priorityStyles: Record<TicketPriorityFilter, string> = {
    low: "border-slate-200 bg-slate-50 text-slate-600",
    medium: "border-amber-200 bg-amber-50 text-amber-700",
    high: "border-red-200 bg-red-50 text-red-700",
    all: ''
};

export type TicketCategory = 'technical' | 'billing' | 'general' | 'feedback';

export const TICKET_STATUSES: {
    value: TicketStatus;
    label: string;
}[] = [
        { value: "open", label: "Open" },
        { value: "in_progress", label: "In Progress" },
        { value: "closed", label: "Closed" },
    ];

export const TICKET_PRIORITIES: {
    value: TicketPriority;
    label: string;
}[] = [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
    ];

export const TICKET_CATEGORIES: {
    value: TicketCategory;
    label: string;
}[] = [
        { value: "general", label: "General" },
        { value: "technical", label: "Technical" },
        { value: "billing", label: "Billing" },
        { value: "feedback", label: "Feedback" },
    ];

const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());


export function getTicketsColumns({ onDelete, canManageActions }: TicketColumnsProps): Column<Ticket>[] {
    return [
        {
            key: "subject",
            header: "Ticket",
            render: (ticket: Ticket) => (
                <div className="max-w-xs" >
                    <Link
                        href={`/tickets/${ticket.id}`}
                        className="font-medium text-primary hover:underline"
                    >
                        {ticket.subject}
                    </Link>
                    <p className="mt-1 truncate text-xs text-[#64748B]" >
                        {ticket.description}
                    </p>
                </div>
            ),
        },
        {
            key: "category",
            header: "Category",
            render: (ticket: Ticket) => (
                <div>
                    <p className="font-medium text-slate-700 capitalize" >
                        {ticket.category || '-'}
                    </p>
                </div>
            ),
        },
        {
            key: "customer",
            header: "Customer",
            render: (ticket: Ticket) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {ticket.customer.name}
                    </p>
                    <p className="text-xs text-slate-500" >
                        {ticket.customer.email}
                    </p>
                </div>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (ticket: Ticket) => (
                <Badge variant="outline" className={statusStyles[ticket.status]} >
                    {formatLabel(ticket.status)}
                </Badge>
            ),
        },
        {
            key: "priority",
            header: "Priority",
            render: (ticket: Ticket) => (
                <Badge variant="outline" className={priorityStyles[ticket.priority]} >
                    {formatLabel(ticket.priority)}
                </Badge>
            ),
        },
        {
            key: "created_at",
            header: "Created",
            render: (ticket: Ticket) => (
                <span className="whitespace-nowrap text-sm text-slate-600" >
                    {
                        new Intl.DateTimeFormat("en", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        }).format(new Date(ticket.created_at))
                    }
                </span>
            ),
        },
        {
            key: "actions",
            header: "",
            render: (ticket: Ticket) => (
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
                                href={`/tickets/${ticket.id}`}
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
                                        href={`/tickets/${ticket.id}/edit`}
                                    >
                                        <Pencil />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    className="cursor-pointer"
                                    variant="destructive"
                                    onClick={() => onDelete(ticket)}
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
