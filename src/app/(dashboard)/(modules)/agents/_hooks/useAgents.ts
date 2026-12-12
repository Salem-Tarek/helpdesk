"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query"
import type { AgentsQueryParams } from "../_types/index"
import { agentsQuery } from "../_queries/index"
import { createAgent, updateAgent, deleteAgent } from '../_services/agents.actions'
import { queryKeys } from "@/config/constants/index";

export function useAgents(params: AgentsQueryParams) {
    return useQuery(agentsQuery(params));
}

export function useCreateAgent() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createAgent,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.agents.all }),
    });
}

export function useUpdateAgent() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateAgent,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.agents.all }),
    });
}

export function useDeleteAgent() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteAgent,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.agents.all }),
    });
}