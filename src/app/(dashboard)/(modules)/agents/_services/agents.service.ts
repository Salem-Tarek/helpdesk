import "server-only";

import { fetcher, FetchError } from "@/lib/fetcher";
import { AgentsResponse, AgentsStats, AgentResponse, AgentsQueryParams } from "../_types/index";
import { API_URL } from "@/config/api";

export function getAgents(params: AgentsQueryParams, signal?: AbortSignal) {
    return fetcher<AgentsResponse>(`${API_URL}/agents`, { params, signal, cache: "no-store" })
}

export function getAgent(id: string | number) {
    try {
        return fetcher<AgentResponse>(`${API_URL}/agent/${id}`);
    } catch (error) {
        if (error instanceof FetchError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export function getAgentsStats() {
    return fetcher<AgentsStats>(`${API_URL}/agents/stats`, {
        cache: "no-store",
    });
}

