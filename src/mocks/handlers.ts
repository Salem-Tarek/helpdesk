import { http, HttpResponse } from "msw";
import { tickets } from "./data/tickets";

export const handlers = [
    http.get("https://helpdesk-api.local/tickets", ({ request }) => {
        const url = new URL(request.url);

        const page = Number(url.searchParams.get("page") || 1);
        const limit = Number(url.searchParams.get("limit") || 10);

        const search = url.searchParams.get("search")?.toLowerCase();
        const status = url.searchParams.get("status");
        const priority = url.searchParams.get("priority");

        let filteredTickets = [...tickets];

        if (search) {
            filteredTickets = filteredTickets.filter((ticket) =>
                ticket.subject.toLowerCase().includes(search)
            );
        }

        if (status) {
            filteredTickets = filteredTickets.filter(
                (ticket) => ticket.status === status
            );
        }

        if (priority) {
            filteredTickets = filteredTickets.filter(
                (ticket) => ticket.priority === priority
            );
        }

        const total = filteredTickets.length;
        const start = (page - 1) * limit;

        const data = filteredTickets.slice(start, start + limit);

        return HttpResponse.json({
            data,
            total,
            page,
            limit,
        });
    }),

    http.get("https://helpdesk-api.local/tickets/stats", () => {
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
];