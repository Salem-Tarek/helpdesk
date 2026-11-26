"use server";

import { fetcher, FetchError } from "@/lib/fetcher";
import { TicketsResponse, TicketsStats, Ticket, CreateTicketPayload } from "../_types/index";
import { API_URL } from "@/config/api";
import { revalidatePath } from "next/cache";

export async function getTickets() {
    return fetcher<TicketsResponse>(`${API_URL}/tickets`, { cache: "no-store" });
}

export async function getTicket(id: string | number) {
    try {
        return await fetcher<{ data: Ticket }>(`/ticket/${id}`);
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

export async function createTicket(payload: CreateTicketPayload) {
    const res = await fetcher<{ data: Ticket, message: string }>("/tickets", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    revalidatePath("/tickets");
    return res;
}

export async function updateTicket(id: number | string, payload: Partial<CreateTicketPayload>) {
    const res = await fetcher<{ data: Ticket, message: string }>(`/tickets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/tickets");
    return res;
}
