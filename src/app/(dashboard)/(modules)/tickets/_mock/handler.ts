import { http, HttpResponse } from "msw";
import { tickets } from "./data";
import type { CreateTicketPayload, Ticket } from "../_types/index";

export const handlers = [
    http.get("*/tickets/stats", () => {
        const total = tickets.length;

        const open = tickets.filter(
            (ticket) => ticket.status === "open"
        ).length;

        const in_progress = tickets.filter(
            (ticket) => ticket.status === "in_progress"
        ).length;

        const closed = tickets.filter(
            (ticket) => ticket.status === "closed"
        ).length;

        return HttpResponse.json({
            total,
            open,
            in_progress,
            closed,
        });
    }),

    http.get("*/ticket/:id", ({ params }) => {
        const { id } = params;

        const ticket = tickets.find((t) => String(t.id) === String(id));

        if (!ticket) {
            return HttpResponse.json(
                { message: `Ticket with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: ticket });
    }),

    http.get("*/tickets/:id", ({ params }) => {
        const { id } = params;

        const ticket = tickets.find((t) => String(t.id) === String(id));

        if (!ticket) {
            return HttpResponse.json(
                { message: `Ticket with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: ticket });
    }),

    http.get("*/tickets", ({ request }) => {
        const url = new URL(request.url);

        const rawLimit = url.searchParams.get("limit");
        const isAll = rawLimit?.trim().toLowerCase() === "all";

        const hasPagination =
            url.searchParams.has("page") || url.searchParams.has("limit");
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = isAll ? "all" : Math.max(1, Number(rawLimit) || 10);
        const search = url.searchParams.get("search")?.trim().toLowerCase();
        const status = url.searchParams.get("status");
        const priority = url.searchParams.get("priority");

        let filteredTickets = [...tickets];

        if (search) {
            filteredTickets = filteredTickets.filter(
                (ticket) =>
                    ticket.subject.toLowerCase().includes(search) ||
                    ticket.description.toLowerCase().includes(search) ||
                    ticket.customer.name.toLowerCase().includes(search) ||
                    ticket.customer.email.toLowerCase().includes(search)
            );
        }

        if (status && status !== "all") {
            filteredTickets = filteredTickets.filter(
                (ticket) => ticket.status === status
            );
        }

        if (priority && priority !== "all") {
            filteredTickets = filteredTickets.filter(
                (ticket) => ticket.priority === priority
            );
        }

        const total = filteredTickets.length;

        if (isAll) {
            return HttpResponse.json({
                data: filteredTickets.map(({ id, subject }) => ({ id, subject })),
                pagination: {
                    totalItems: total,
                    totalPages: 1,
                    page: 1,
                    limit,
                },
            });
        }

        const effectiveLimit = limit as number;
        const totalPages = Math.max(1, Math.ceil(total / effectiveLimit));

        const start = (page - 1) * effectiveLimit;
        const data = hasPagination
            ? filteredTickets.slice(start, start + effectiveLimit)
            : filteredTickets;

        return HttpResponse.json({
            data,
            pagination: {
                totalItems: total,
                totalPages,
                page,
                limit,
            },
        });
    }),

    http.post("*/tickets", async ({ request }) => {
        const body = (await request.json()) as CreateTicketPayload;

        const customerMap: Record<string, { name: string; email: string }> = {
            "1": { name: "Ahmed Mohamed", email: "ahmed@example.com" },
            "2": { name: "Sara Ali", email: "sara@example.com" },
            "3": { name: "Omar Hassan", email: "omar@example.com" },
        };

        const customerInfo = customerMap[body.customerId] || {
            name: "Customer #" + body.customerId,
            email: `customer${body.customerId}@example.com`,
        };

        const newTicket: Ticket = {
            id: String(Date.now()),
            subject: body.subject,
            description: body.description,
            status: body.status ?? "open",
            priority: body.priority,
            customer: {
                id: body.customerId,
                name: customerInfo.name,
                email: customerInfo.email,
            },
            created_at: new Date().toISOString(),
        };

        tickets.unshift(newTicket);

        return HttpResponse.json(
            { data: newTicket, message: "Ticket created successfully" },
            { status: 201 }
        );
    }),

    http.patch("*/tickets/:id", async ({ request, params }) => {
        const body = (await request.json()) as CreateTicketPayload;
        const { id } = params;

        const ticketIndex = tickets.findIndex(ticket => ticket.id === id);

        if (ticketIndex === -1) {
            return HttpResponse.json(
                { message: "Ticket not found" },
                { status: 404 }
            );
        }

        const customerMap: Record<string, { name: string; email: string }> = {
            "1": { name: "Ahmed Mohamed", email: "ahmed@example.com" },
            "2": { name: "Sara Ali", email: "sara@example.com" },
            "3": { name: "Omar Hassan", email: "omar@example.com" },
        };

        const customerInfo = customerMap[body.customerId] || {
            name: `Customer #${body.customerId}`,
            email: `customer${body.customerId}@example.com`,
        };

        const existingTicket = tickets[ticketIndex];

        const updatedTicket: Ticket = {
            ...existingTicket,
            subject: body.subject,
            description: body.description,
            priority: body.priority,
            customer: {
                id: body.customerId,
                name: customerInfo.name,
                email: customerInfo.email,
            },
        };

        tickets[ticketIndex] = updatedTicket;

        return HttpResponse.json(
            { data: updatedTicket, message: "Ticket updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/tickets/:id", async ({ params }) => {
        const { id } = params;

        const ticketIndex = tickets.findIndex(ticket => ticket.id === id);

        if (ticketIndex === -1) {
            return HttpResponse.json(
                { message: "Ticket not found" },
                { status: 404 }
            );
        }

        tickets.splice(ticketIndex, 1);

        return HttpResponse.json(
            { message: "Ticket deleted successfully" },
            { status: 200 }
        );
    }),
];
