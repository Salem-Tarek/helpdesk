"use client";

import { useQuery } from "@tanstack/react-query"
import type { TicketsQueryParams } from "../_types/index"
import { ticketsQuery } from "../_queries/index"


export function useTickets(params: TicketsQueryParams) {
    return useQuery(ticketsQuery(params));
}