import { tickets } from "./data/tickets";

export function handleMockFallback(urlStr: string): unknown {
    const url = new URL(urlStr);
    const pathname = url.pathname;

    // 1. Stats endpoint: /tickets/stats
    if (pathname.endsWith("/tickets/stats")) {
        const total = tickets.length;
        const open = tickets.filter((t) => t.status === "open").length;
        const in_progress = tickets.filter(
            (t) => t.status === "in_progress"
        ).length;
        const closed = tickets.filter((t) => t.status === "closed").length;
        return { total, open, in_progress, closed };
    }

    // 2. Single ticket endpoint: /ticket/:id or /tickets/:id
    const singleMatch = pathname.match(/\/(?:ticket|tickets)\/([^/]+)$/);
    if (singleMatch && singleMatch[1] !== "stats") {
        const id = singleMatch[1];
        const ticket = tickets.find((t) => String(t.id) === String(id));
        if (!ticket) {
            const err = new Error(`Ticket with id "${id}" not found`);
            (err as unknown as { status: number }).status = 404;
            throw err;
        }
        return { data: ticket };
    }

    // 3. Tickets list endpoint: /tickets
    if (pathname.endsWith("/tickets")) {
        const hasPagination =
            url.searchParams.has("page") || url.searchParams.has("limit");
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = Math.max(1, Number(url.searchParams.get("limit")) || 10);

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
        const totalPages = Math.max(1, Math.ceil(total / limit));
        const start = (page - 1) * limit;
        const data = hasPagination
            ? filteredTickets.slice(start, start + limit)
            : filteredTickets;

        return {
            data,
            pagination: {
                totalItems: total,
                totalPages,
                page,
                limit,
            },
        };
    }

    throw new Error(`No mock handler found for ${pathname}`);
}
