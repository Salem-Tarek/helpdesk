"use server";

import { fetcher } from "@/lib/fetcher";
import type { CreateTicketPayload, UpdateTicketPayload, TicketMutationResponse } from "../_types/index";
import { revalidatePath } from "next/cache";

export async function createTicket(payload: CreateTicketPayload) {
    const res = await fetcher<TicketMutationResponse>("/tickets", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    revalidatePath("/tickets");
    return res;
}

export async function updateTicket(id: number | string, payload: UpdateTicketPayload) {
    const res = await fetcher<TicketMutationResponse>(`/tickets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/tickets");
    return res;
}
