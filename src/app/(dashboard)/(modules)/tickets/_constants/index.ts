import type { TicketStatus, TicketPriority } from "../_types";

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