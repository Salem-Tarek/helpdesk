import { fetcher } from "@/lib/fetcher";
import { TicketsResponse, TicketsStats } from "../_types/index"
import { API_URL } from "@/config/api"

export async function getTickets() {
    return fetcher<TicketsResponse>(`${API_URL}/tickets`, { cache: "no-store" });
}

export async function getTicketsStats() {
    return fetcher<TicketsStats>(`${API_URL}/tickets/stats`, {
        cache: "no-store",
    });
}