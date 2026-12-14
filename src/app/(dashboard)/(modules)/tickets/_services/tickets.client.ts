import { fetcher } from "@/lib/fetcher";
import type {
    TicketsResponse,
    TicketsQueryParams,
    CreateTicketPayload,
    TicketMutationResponse,
    UpdateTicketServiceParam,
} from "../_types/index";

export async function getTickets(
    params: TicketsQueryParams,
    signal?: AbortSignal
) {
    return fetcher<TicketsResponse>(`/tickets`, { params, signal, cache: "no-store" });
}

export function createTicket(payload: CreateTicketPayload) {
    return fetcher<TicketMutationResponse>("/tickets", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateTicket({ id, payload }: UpdateTicketServiceParam) {
    return fetcher<TicketMutationResponse>(`/tickets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export function deleteTicket(id: string | number) {
    return fetcher<TicketMutationResponse>(`/tickets/${id}`, {
        method: "DELETE",
    });
}
