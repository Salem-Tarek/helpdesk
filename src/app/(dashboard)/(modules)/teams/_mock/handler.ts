import { http, HttpResponse } from "msw";
import { teams } from "./data";
import { requireModuleViewAccess } from "@/mocks/auth";
import type {
    CreateTeamPayload,
    UpdateTeamPayload,
    Team,
    agentObject,
} from "../_types/index";
import { API_URL } from '@/config/api'

// const toAgents = (ids: string[]) =>
//     agents
//         .filter((agent) => ids.includes(String(agent.id)))
//         .map((agent) => ({ id: String(agent.id), name: agent.name }));

const toAgents = async (ids: string[]): Promise<Team["agents"]> => {
    if (ids.length === 0) return [];

    const res = await fetch(`${API_URL}/agents?limit=all`);
    if (!res.ok) throw new Error("Failed to fetch agents");

    const { data } = (await res.json()) as { data: agentObject[] };

    return data
        .filter((agent) => ids.includes(String(agent.id)))
        .map((agent) => ({ id: String(agent.id), name: agent.name }));
};

export const handlers = [
    http.get("*/teams/stats", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewTeams");
        if (denied) return denied;

        const all = teams.length;

        const active = teams.filter(
            (team) => team.status === "active"
        ).length;

        const inactive = teams.filter(
            (team) => team.status === "inactive"
        ).length;

        return HttpResponse.json({
            all,
            active,
            inactive,
        });
    }),

    http.get("*/team/:id", ({ request, params }) => {
        const denied = requireModuleViewAccess(request, "canViewTeams");
        if (denied) return denied;

        const { id } = params;

        const team = teams.find((c) => String(c.id) === String(id));

        if (!team) {
            return HttpResponse.json(
                { message: `Team with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: team });
    }),

    http.get("*/teams", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewTeams");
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
        const category = url.searchParams.get("category");

        let filteredteams = [...teams];

        if (search) {
            filteredteams = filteredteams.filter(
                (team) =>
                    team.name.toLowerCase().includes(search) ||
                    team.description.toLowerCase().includes(search) ||
                    team.category?.toLowerCase().includes(search)
            );
        }

        if (status && status !== "all") {
            filteredteams = filteredteams.filter(
                (team) => team.status === status
            );
        }

        if (category && category !== "all") {
            filteredteams = filteredteams.filter(
                (team) => team.category === category
            );
        }

        const total = filteredteams.length;

        if (isAll) {
            return HttpResponse.json({
                data: filteredteams.map(({ id, name, agents, category }) => ({ id, name, agents, category })),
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

    http.post(`${API_URL}/teams`, async ({ request }) => {
        const body = (await request.json()) as CreateTeamPayload;

        // Check for a duplicate name before building anything
        const isThereTeamWithSameName = teams.some(
            (team) => team.name.trim().toLowerCase() === body.name.trim().toLowerCase()
        );

        if (isThereTeamWithSameName) {
            return HttpResponse.json(
                { message: `Team with the same name already exists.` },
                { status: 409 }
            );
        }

        const newTeam: Team = {
            id: String(Date.now()),
            name: body.name,
            description: body.description ?? "",
            agents: await toAgents(body.agents ?? []),
            category: body.category,
            status: body.status ?? "active",
            created_at: new Date().toISOString(),
        };

        teams.unshift(newTeam);

        return HttpResponse.json(
            { message: "Team created successfully" },
            { status: 201 }
        );
    }),

    http.patch(`${API_URL}/teams/:id`, async ({ request, params }) => {
        const body = (await request.json()) as UpdateTeamPayload;
        const { id } = params;

        const teamIndex = teams.findIndex(
            (team) => String(team.id) === String(id)
        );

        if (teamIndex === -1) {
            return HttpResponse.json(
                { message: "Team not found" },
                { status: 404 }
            );
        }

        const existingTeam = teams[teamIndex];

        const updatedTeam: Team = {
            ...existingTeam,
            ...body,
            agents: body.agents ? await toAgents(body.agents) : existingTeam.agents,
        };

        teams[teamIndex] = updatedTeam;

        return HttpResponse.json(
            { message: "Team updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/teams/:id", async ({ params }) => {
        const { id } = params;

        const teamIndex = teams.findIndex(
            (team) => String(team.id) === String(id)
        );

        if (teamIndex === -1) {
            return HttpResponse.json(
                { message: "Team not found" },
                { status: 404 }
            );
        }

        teams.splice(teamIndex, 1);

        return HttpResponse.json(
            { message: "Team deleted successfully" },
            { status: 200 }
        );
    }),
];