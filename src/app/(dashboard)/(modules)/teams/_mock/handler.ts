import { http, HttpResponse } from "msw";
import { teams } from "./data";
import type {
    CreateTeamPayload,
    UpdateTeamPayload,
    Team,
} from "../_types/index";

export const handlers = [
    // Stats: must stay above "*/teams/:id" so "stats" isn't treated as an id
    http.get("*/teams/stats", () => {
        const all = teams.length;

        const active = teams.filter(
            (agent) => agent.status === "active"
        ).length;

        const inactive = teams.filter(
            (agent) => agent.status === "inactive"
        ).length;

        return HttpResponse.json({
            all,
            active,
            inactive,
        });
    }),

    http.get("*/agent/:id", ({ params }) => {
        const { id } = params;

        const agent = teams.find((c) => String(c.id) === String(id));

        if (!agent) {
            return HttpResponse.json(
                { message: `Team with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: agent });
    }),

    http.get("*/teams", ({ request }) => {
        const url = new URL(request.url);

        const rawLimit = url.searchParams.get("limit");
        const isAll = rawLimit?.trim().toLowerCase() === "all";

        const hasPagination =
            url.searchParams.has("page") || url.searchParams.has("limit");
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = isAll ? "all" : Math.max(1, Number(rawLimit) || 10);

        const search = url.searchParams.get("search")?.trim().toLowerCase();
        const status = url.searchParams.get("status");
        const category = url.searchParams.get("category");

        let filteredteams = [...teams];

        if (search) {
            filteredteams = filteredteams.filter(
                (agent) =>
                    agent.name.toLowerCase().includes(search) ||
                    agent.description.toLowerCase().includes(search) ||
                    agent.category?.toLowerCase().includes(search)
            );
        }

        if (status && status !== "all") {
            filteredteams = filteredteams.filter(
                (agent) => agent.status === status
            );
        }

        if (category && category !== "all") {
            filteredteams = filteredteams.filter(
                (agent) => agent.category === category
            );
        }

        const total = filteredteams.length;

        if (isAll) {
            return HttpResponse.json({
                data: filteredteams.map(({ id, name }) => ({ id, name })),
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
            ? filteredteams.slice(start, start + effectiveLimit)
            : filteredteams;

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

    http.post("*/teams", async ({ request }) => {
        const body = (await request.json()) as CreateTeamPayload;
        const newTeam: Team = {
            id: String(Date.now()),
            name: body.name,
            description: body.description,
            // TODO: convert it to be real number
            agentsCount: 2,
            category: body.category,
            status: body.status ?? "active",
            created_at: new Date().toISOString(),
        };

        teams.unshift(newTeam);

        return HttpResponse.json(
            { data: newTeam, message: "Team created successfully" },
            { status: 201 }
        );
    }),

    http.patch("*/teams/:id", async ({ request, params }) => {
        const body = (await request.json()) as UpdateTeamPayload;
        const { id } = params;

        const agentIndex = teams.findIndex(
            (agent) => String(agent.id) === String(id)
        );

        if (agentIndex === -1) {
            return HttpResponse.json(
                { message: "Team not found" },
                { status: 404 }
            );
        }

        const existingTeam = teams[agentIndex];

        const updatedTeam: Team = {
            ...existingTeam,
            ...body,
        };

        teams[agentIndex] = updatedTeam;

        return HttpResponse.json(
            { data: updatedTeam, message: "Team updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/teams/:id", async ({ params }) => {
        const { id } = params;

        const agentIndex = teams.findIndex(
            (agent) => String(agent.id) === String(id)
        );

        if (agentIndex === -1) {
            return HttpResponse.json(
                { message: "Team not found" },
                { status: 404 }
            );
        }

        teams.splice(agentIndex, 1);

        return HttpResponse.json(
            { message: "Team deleted successfully" },
            { status: 200 }
        );
    }),
];