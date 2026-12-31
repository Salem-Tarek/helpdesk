import { http, HttpResponse } from "msw";
import { agents } from "./data";
import { requireModuleViewAccess, requireModuleAccess } from "@/mocks/auth";
import type {
    CreateAgentPayload,
    UpdateAgentPayload,
    Agent,
} from "../_types/index";

export const handlers = [
    // Stats: must stay above "*/agents/:id" so "stats" isn't treated as an id
    http.get("*/agents/stats", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewAgents");
        if (denied) return denied;

        const all = agents.length;

        const active = agents.filter(
            (agent) => agent.status === "active"
        ).length;

        const inactive = agents.filter(
            (agent) => agent.status === "inactive"
        ).length;

        return HttpResponse.json({
            all,
            active,
            inactive,
        });
    }),

    http.get("*/agent/:id", ({ request, params }) => {
        const denied = requireModuleViewAccess(request, "canViewAgents");
        if (denied) return denied;

        const { id } = params;

        const agent = agents.find((c) => String(c.id) === String(id));

        if (!agent) {
            return HttpResponse.json(
                { message: `Agent with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: agent });
    }),

    http.get("*/agents", ({ request }) => {
        const url = new URL(request.url);
        const access = url.searchParams.get("access")

        const denied = requireModuleViewAccess(request, "canViewAgents");
        if (denied && !access) return denied;

        const rawLimit = url.searchParams.get("limit");
        const isAll = rawLimit?.trim().toLowerCase() === "all";

        const hasPagination =
            url.searchParams.has("page") || url.searchParams.has("limit");
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = isAll ? "all" : Math.max(1, Number(rawLimit) || 10);

        const search = url.searchParams.get("search")?.trim().toLowerCase();
        const status = url.searchParams.get("status"); // "all" | "active" | "inactive"

        let filteredagents = [...agents];

        if (search) {
            filteredagents = filteredagents.filter(
                (agent) =>
                    agent.name.toLowerCase().includes(search) ||
                    agent.email.toLowerCase().includes(search) ||
                    agent.phone?.toLowerCase().includes(search)
            );
        }

        if (status && status !== "all") {
            filteredagents = filteredagents.filter(
                (agent) => agent.status === status
            );
        }

        const total = filteredagents.length;

        if (isAll) {
            return HttpResponse.json({
                data: filteredagents.map(({ id, name }) => ({ id, name })),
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
            ? filteredagents.slice(start, start + effectiveLimit)
            : filteredagents;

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

    http.post("*/agents", async ({ request }) => {
        const body = (await request.json()) as CreateAgentPayload;
        const { teams } = await import("@/app/(dashboard)/(modules)/teams/_mock/data");
        const matchedTeam = body.teamId
            ? teams.find((team) => String(team.id) === String(body.teamId))
            : null;
        const newAgent: Agent = {
            id: String(Date.now()),
            name: body.name,
            email: body.email,
            phone: body.phone,
            // TODO: convert it to be file so all to be formData
            // avatar: body?.avatar || null,
            role: body?.role,
            status: body.status ?? "active",
            team: body.teamId
                ? {
                    id: String(body.teamId),
                    name: matchedTeam?.name ?? `Team #${body.teamId}`,
                }
                : null,
            created_at: new Date().toISOString(),
        };

        agents.unshift(newAgent);

        return HttpResponse.json(
            { data: newAgent, message: "Agent created successfully" },
            { status: 201 }
        );
    }),

    http.patch("*/agents/:id", async ({ request, params }) => {
        const body = (await request.json()) as UpdateAgentPayload;
        const { id } = params;

        const agentIndex = agents.findIndex(
            (agent) => String(agent.id) === String(id)
        );

        if (agentIndex === -1) {
            return HttpResponse.json(
                { message: "Agent not found" },
                { status: 404 }
            );
        }

        const existingAgent = agents[agentIndex];
        let nextTeam = existingAgent.team;
        if ("teamId" in body) {
            if (body.teamId) {
                const { teams } = await import("@/app/(dashboard)/(modules)/teams/_mock/data");
                const matchedTeam = teams.find((team) => String(team.id) === String(body.teamId));
                nextTeam = {
                    id: String(body.teamId),
                    name: matchedTeam?.name ?? `Team #${body.teamId}`,
                };
            } else {
                nextTeam = null;
            }
        }

        const updatedAgent: Agent = {
            ...existingAgent,
            ...body,
            team: nextTeam,
        };

        agents[agentIndex] = updatedAgent;

        return HttpResponse.json(
            { data: updatedAgent, message: "Agent updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/agents/:id", async ({ request, params }) => {
        const denied = requireModuleAccess(request, "canManageTickets");
        if (denied) return denied;

        const { id } = params;

        const agentIndex = agents.findIndex(
            (agent) => String(agent.id) === String(id)
        );

        if (agentIndex === -1) {
            return HttpResponse.json(
                { message: "Agent not found" },
                { status: 404 }
            );
        }

        agents.splice(agentIndex, 1);

        return HttpResponse.json(
            { message: "Agent deleted successfully" },
            { status: 200 }
        );
    }),
];