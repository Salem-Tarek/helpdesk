import { fetcher } from "@/lib/fetcher";
import type { TeamsResponse, TeamsQueryParams } from "../_types/index";

export function getTeams(params: TeamsQueryParams, signal?: AbortSignal) {
    return fetcher<TeamsResponse>(`/teams`, { params, signal, cache: 'no-store' })
}