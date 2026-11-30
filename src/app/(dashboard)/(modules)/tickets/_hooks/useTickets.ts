"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query"
import type { TicketsQueryParams } from "../_types/index"
import { ticketsQuery } from "../_queries/index"
import { createTicket, updateTicket, deleteTicket } from '../_services/tickets.actions'
import { queryKeys } from "@/config/constants/index";

export function useTickets(params: TicketsQueryParams) {
    return useQuery(ticketsQuery(params));
}

export function useCreateTicket() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createTicket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.tickets.all }),
    });
}

export function useUpdateTicket() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateTicket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.tickets.all }),
    });
}

export function useDeleteTicket() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteTicket,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.tickets.all }),
    });
}