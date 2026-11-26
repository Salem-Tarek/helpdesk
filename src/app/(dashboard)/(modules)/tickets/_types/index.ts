import { ApiResponse, SingleItemApiResponse } from "@/types/api"

export type TicketStatus = "open" | "in_progress" | "closed" | "all";

export type TicketPriority = "low" | "medium" | "high" | "all";

export type Ticket = {
    id: string;
    subject: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    customer: {
        id: string;
        name: string;
        email: string;
    };
    created_at: string;
};

export type TicketsStats = {
    total: number;
    open: number;
    in_progress: number;
    closed: number;
};

export type TicketsResponse = ApiResponse<Ticket>;
export type TicketResponse = SingleItemApiResponse<Ticket>;

export type CreateTicketPayload = {
    subject: string;
    description: string;
    customerId: string;
    priority: "low" | "medium" | "high";
};