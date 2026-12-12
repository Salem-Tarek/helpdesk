import { queryOptions } from "@tanstack/react-query";
import { queryKeys } from "@/config/constants/index";
import { getTeams } from "../_services/teams.client";
import type { TeamsQueryParams } from "../_types";

export function teamsQuery(params: TeamsQueryParams) {
    return queryOptions({
        queryKey: queryKeys.teams.list(params),
        queryFn: ({ signal }) => getTeams(params, signal),
        staleTime: 60 * 1000
    })
}