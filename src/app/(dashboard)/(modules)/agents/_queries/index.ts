import { queryOptions } from "@tanstack/react-query";
import { queryKeys } from "@/config/constants/index";
import { getAgents } from "../_services/agents.client";
import type { AgentsQueryParams } from "../_types";

export function agentsQuery(params: AgentsQueryParams) {
    return queryOptions({
        queryKey: queryKeys.agents.list(params),
        queryFn: ({ signal }) => getAgents(params, signal),
        staleTime: 60 * 1000
    })
}