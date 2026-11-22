
import { Badge } from "@/components/ui/badge";
import GenericTable, {
    type Column,
} from "@/components/shared/tables/GenericTable";

import type {
    Ticket,
    TicketStatus,
    TicketPriority,
} from "../_types";

type TicketsTableProps = {
    tickets: Ticket[];
};

const statusStyles: Record<TicketStatus, string> = {
    open: "border-blue-200 bg-blue-50 text-blue-700",
    in_progress: "border-amber-200 bg-amber-50 text-amber-700",
    closed: "border-green-200 bg-green-50 text-green-700",
};

const priorityStyles: Record<TicketPriority, string> = {
    low: "border-slate-200 bg-slate-50 text-slate-600",
    medium: "border-amber-200 bg-amber-50 text-amber-700",
    high: "border-red-200 bg-red-50 text-red-700",
};

const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

const columns: Column<Ticket>[] = [
    {
        key: "subject",
        header: "Ticket",
        render: (ticket) => (
            <div className="max-w-xs">
                <p className="truncate font-medium text-[#0F172A]">
                    {ticket.subject}
                </p>
                <p className="mt-1 truncate text-xs text-[#64748B]">
                    {ticket.description}
                </p>
            </div>
        ),
    },
    {
        key: "customer",
        header: "Customer",
        render: (ticket) => (
            <div>
                <p className="font-medium text-slate-700">
                    {ticket.customer.name}
                </p>
                <p className="text-xs text-slate-500">
                    {ticket.customer.email}
                </p>
            </div>
        ),
    },
    {
        key: "priority",
        header: "Priority",
        render: (ticket) => (
            <Badge
                variant="outline"
                className={priorityStyles[ticket.priority]}
            >
                {formatLabel(ticket.priority)}
            </Badge>
        ),
    },
    {
        key: "status",
        header: "Status",
        render: (ticket) => (
            <Badge
                variant="outline"
                className={statusStyles[ticket.status]}
            >
                {formatLabel(ticket.status)}
            </Badge>
        ),
    },
    {
        key: "created_at",
        header: "Created",
        render: (ticket) => (
            <span className="whitespace-nowrap text-sm text-slate-600">
                {new Intl.DateTimeFormat("en", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                }).format(new Date(ticket.created_at))}
            </span>
        ),
    },
];

export default function TicketsTable({ tickets }: TicketsTableProps) {
    return (
        <GenericTable
            data={tickets}
            columns={columns}
            rowKey={(ticket) => ticket.id}
            emptyMessage="No tickets found."
        />
    );
}
