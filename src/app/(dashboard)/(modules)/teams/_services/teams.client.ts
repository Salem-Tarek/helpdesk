import { fetcher } from "@/lib/fetcher";
import type {
    TeamsResponse,
    TeamsQueryParams,
    CreateTeamPayload,
    TeamMutationResponse,
    UpdateTeamServiceParam,
} from "../_types/index";

export function getTeams(params: TeamsQueryParams, signal?: AbortSignal) {
    return fetcher<TeamsResponse>(`/teams`, { params, signal, cache: 'no-store' })
}

export function createTeam(payload: CreateTeamPayload) {
    return fetcher<TeamMutationResponse>("/teams", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateTeam({ id, payload }: UpdateTeamServiceParam) {
    return fetcher<TeamMutationResponse>(`/teams/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export function deleteTeam(id: string | number) {
    return fetcher<TeamMutationResponse>(`/teams/${id}`, {
        method: "DELETE",
    });
}