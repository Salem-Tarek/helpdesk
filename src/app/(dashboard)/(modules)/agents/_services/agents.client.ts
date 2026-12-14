import { fetcher } from "@/lib/fetcher";
import type {
    AgentsResponse,
    AgentsQueryParams,
    CreateAgentPayload,
    AgentMutationResponse,
    UpdateAgentServiceParam,
} from "../_types/index";

export function getAgents(params: AgentsQueryParams, signal?: AbortSignal) {
    return fetcher<AgentsResponse>(`/agents`, { params, signal, cache: "no-store" })
}

export function createAgent(payload: CreateAgentPayload) {
    return fetcher<AgentMutationResponse>("/agents", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateAgent({ id, payload }: UpdateAgentServiceParam) {
    return fetcher<AgentMutationResponse>(`/agents/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export function deleteAgent(id: string | number) {
    return fetcher<AgentMutationResponse>(`/agents/${id}`, {
        method: "DELETE",
    });
}