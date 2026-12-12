import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query"
import type { TeamsQueryParams } from "../_types/index"
import { teamsQuery } from "../_queries/index"
import { createTeam, updateTeam, deleteTeam } from '../_services/teams.actions'
import { queryKeys } from "@/config/constants/index";

export function useTeams(params: TeamsQueryParams) {
    return useQuery(teamsQuery(params));
}

export function useCreateTeam() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createTeam,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.teams.all }),
    })
}

export function useUpdateTeam() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateTeam,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.teams.all }),
    })
}

export function useDeleteTeam() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteTeam,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.teams.all }),
    })
}