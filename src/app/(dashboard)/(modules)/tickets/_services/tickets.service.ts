import "server-only";

import { fetcher, FetchError } from "@/lib/fetcher";
import { TicketsResponse, TicketsStats, TicketResponse, TicketsQueryParams } from "../_types/index";
import { API_URL } from "@/config/api";

export async function getTickets(params: TicketsQueryParams, signal?: AbortSignal) {
    return fetcher<TicketsResponse>(`${API_URL}/tickets`, { params, signal, cache: "no-store" });
}

export async function getTicket(id: string | number) {
    try {
        return await fetcher<TicketResponse>(`${API_URL}/ticket/${id}`);
    } catch (error) {
        if (error instanceof FetchError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export async function getTicketsStats() {
    return fetcher<TicketsStats>(`${API_URL}/tickets/stats`, {
        cache: "no-store",
    });
}
