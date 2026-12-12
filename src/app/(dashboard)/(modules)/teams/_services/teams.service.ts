import "server-only"

import { fetcher, FetchError } from "@/lib/fetcher"
import { TeamsResponse, TeamsQueryParams, TeamResponse, TeamsStats } from "../_types/index"

export function getTeams(params: TeamsQueryParams, signal?: AbortSignal) {
    return fetcher<TeamsResponse>(`/teams`, { params, signal, cache: 'no-store' })
}

export function getTeam(id: string | number) {
    try {
        return fetcher<TeamResponse>(`/team/${id}`);
    } catch (error) {
        if (error instanceof FetchError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export function getTeamsStats() {
    return fetcher<TeamsStats>(`/teams/stats`, {
        cache: "no-store",
    });
}
