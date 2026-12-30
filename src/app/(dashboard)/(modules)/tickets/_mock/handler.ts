import { http, HttpResponse } from "msw";
import { tickets } from "./data";
import type { CreateTicketPayload, Ticket } from "../_types/index";
import { resolveRequestUser, requireModuleAccess, requireModuleViewAccess } from "@/mocks/auth";

async function resolveTicketRelations(
    body: Pick<CreateTicketPayload, "customerId" | "teamId" | "agentId">
) {
    const [{ customers }, { teams }, { agents }] = await Promise.all([
        import("@/app/(dashboard)/(modules)/customers/_mock/data"),
        import("@/app/(dashboard)/(modules)/teams/_mock/data"),
        import("@/app/(dashboard)/(modules)/agents/_mock/data"),
    ]);

    const matchedCustomer = customers.find(
        (customer) => String(customer.id) === String(body.customerId)
    );
    const customer = matchedCustomer
        ? {
            id: String(matchedCustomer.id),
            name: matchedCustomer.name,
            email: matchedCustomer.email,
        }
        : {
            id: String(body.customerId),
            name: `Customer #${body.customerId}`,
            email: `customer${body.customerId}@example.com`,
        };

    const matchedTeam = body.teamId
        ? teams.find((team) => String(team.id) === String(body.teamId))
        : null;
    const team = body.teamId
        ? {
            id: String(body.teamId),
            name: matchedTeam?.name ?? `Team #${body.teamId}`,
        }
        : null;

    const matchedAgent = body.agentId
        ? matchedTeam?.agents.find((agent) => String(agent.id) === String(body.agentId)) ??
        agents.find((agent) => String(agent.id) === String(body.agentId))
        : null;
    const agent = body.agentId
        ? {
            id: String(body.agentId),
            name: matchedAgent?.name ?? `Agent #${body.agentId}`,
        }
        : null;

    return { customer, team, agent };
}

export const handlers = [
    http.get("*/tickets/stats", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewTickets");
        if (denied) return denied;

        const currentUser = resolveRequestUser(request);
        const scopedTickets =
            currentUser?.role === "agent"
                ? tickets.filter(
                    (ticket) => String(ticket.agent?.id) === String(currentUser.id)
                )
                : tickets;

        const total = scopedTickets.length;

        const open = scopedTickets.filter(
            (ticket) => ticket.status === "open"
        ).length;

        const in_progress = scopedTickets.filter(
            (ticket) => ticket.status === "in_progress"
        ).length;

        const closed = scopedTickets.filter(
            (ticket) => ticket.status === "closed"
        ).length;

        return HttpResponse.json({
            total,
            open,
            in_progress,
            closed,
        });
    }),

    http.get("*/ticket/:id", ({ request, params }) => {
        const denied = requireModuleViewAccess(request, "canViewTickets");
        if (denied) return denied;

        const { id } = params;

        const ticket = tickets.find((t) => String(t.id) === String(id));

        if (!ticket) {
            return HttpResponse.json(
                { message: `Ticket with id "${id}" not found` },
                { status: 404 }
            );
        }

        const currentUser = resolveRequestUser(request);
        if (
            currentUser?.role === "agent" &&
            String(ticket.agent?.id) !== String(currentUser.id)
        ) {
            return HttpResponse.json(
                { message: "You do not have access to get this info." },
                { status: 403 }
            );
        }

        return HttpResponse.json({ data: ticket });
    }),



    http.get("*/tickets", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewTickets");
        if (denied) return denied;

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
        const category = url.searchParams.get("category");

        const currentUser = resolveRequestUser(request);
        let filteredTickets =
            currentUser?.role === "agent"
                ? tickets.filter(
                    (ticket) => String(ticket.agent?.id) === String(currentUser.id)
                )
                : [...tickets];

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

        if (category && category !== "all") {
            filteredTickets = filteredTickets.filter(
                (ticket) => ticket.category === category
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
        const { customer, team, agent } = await resolveTicketRelations(body);

        const newTicket: Ticket = {
            id: String(Date.now()),
            subject: body.subject,
            description: body.description,
            status: body.status ?? "open",
            priority: body.priority,
            category: body.category,
            customer,
            team,
            agent,
            created_at: new Date().toISOString(),
        };

        tickets.unshift(newTicket);

        return HttpResponse.json(
            { data: newTicket, message: "Ticket created successfully" },
            { status: 201 }
        );
    }),

    http.patch("*/tickets/:id", async ({ request, params }) => {
        const body = (await request.json()) as Partial<CreateTicketPayload>;
        const { id } = params;

        const ticketIndex = tickets.findIndex(
            (ticket) => String(ticket.id) === String(id)
        );

        if (ticketIndex === -1) {
            return HttpResponse.json(
                { message: "Ticket not found" },
                { status: 404 }
            );
        }

        const existingTicket = tickets[ticketIndex];
        const { customerId, teamId, agentId, ...fields } = body;

        const { customer, team, agent } = await resolveTicketRelations({
            customerId: customerId ?? existingTicket.customer.id,
            teamId: teamId !== undefined ? teamId : existingTicket.team?.id,
            agentId: agentId !== undefined ? agentId : existingTicket.agent?.id,
        });

        const updatedTicket: Ticket = {
            ...existingTicket,
            ...fields,
            customer: customerId !== undefined ? customer : existingTicket.customer,
            team: teamId !== undefined ? team : existingTicket.team,
            agent: agentId !== undefined ? agent : existingTicket.agent,
        };

        tickets[ticketIndex] = updatedTicket;

        return HttpResponse.json(
            { data: updatedTicket, message: "Ticket updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/tickets/:id", async ({ request, params }) => {
        const denied = requireModuleAccess(request, "canManageTickets");
        if (denied) return denied;

        const { id } = params;

        const ticketIndex = tickets.findIndex(
            (ticket) => String(ticket.id) === String(id)
        );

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
