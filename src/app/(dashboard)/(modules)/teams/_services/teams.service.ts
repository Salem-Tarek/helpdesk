import "server-only"

import { fetcher, FetchError } from "@/lib/fetcher"
import { TeamsResponse, TeamsQueryParams, TeamResponse, TeamsStats } from "../_types/index"
import { API_URL } from "@/config/api";

export function getTeams(params: TeamsQueryParams, signal?: AbortSignal) {
    return fetcher<TeamsResponse>(`${API_URL}/teams`, { params, signal, cache: 'no-store' })
}

export function getTeam(id: string | number) {
    try {
        return fetcher<TeamResponse>(`${API_URL}/team/${id}`);
    } catch (error) {
        if (error instanceof FetchError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export function getTeamsStats() {
    return fetcher<TeamsStats>(`${API_URL}/teams/stats`, {
        cache: "no-store",
    });
}
