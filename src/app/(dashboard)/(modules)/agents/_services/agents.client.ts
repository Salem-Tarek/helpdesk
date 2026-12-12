import { fetcher } from "@/lib/fetcher";
import type { AgentsResponse, AgentsQueryParams } from "../_types/index";

export function getAgents(params: AgentsQueryParams, signal?: AbortSignal) {
    return fetcher<AgentsResponse>(`/agents`, { params, signal, cache: "no-store" })
}