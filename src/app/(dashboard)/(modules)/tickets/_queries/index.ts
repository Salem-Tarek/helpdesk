import { queryOptions } from "@tanstack/react-query";
import { queryKeys } from "@/config/constants/index";
import { getTickets } from "../_services/tickets.client";
import type { TicketsQueryParams } from "../_types";

export function ticketsQuery(params: TicketsQueryParams) {
    return queryOptions({
        queryKey: queryKeys.tickets.list(params),
        queryFn: ({ signal }) => getTickets(params, signal),
        staleTime: 60 * 1000,
    });
}