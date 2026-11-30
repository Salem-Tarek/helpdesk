"use server";

import { fetcher } from "@/lib/fetcher";
import type { CreateTicketPayload, TicketMutationResponse, UpdateTicketServiceParam } from "../_types/index";
import { revalidatePath } from "next/cache";

export async function createTicket(payload: CreateTicketPayload) {
    console.log("Create Ticket Action: started");

    const res = await fetcher<TicketMutationResponse>("/tickets", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    console.log("Create Ticket Action: response", res);
    revalidatePath("/tickets");

    return res;
}

export async function updateTicket({ id, payload }: UpdateTicketServiceParam) {
    const res = await fetcher<TicketMutationResponse>(`/tickets/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/tickets");
    return res;
}

export async function deleteTicket(id: string | number) {
    const res = await fetcher<TicketMutationResponse>(`/tickets/${id}`, {
        method: "DELETE",
    });

    revalidatePath("/tickets");
    return res;
}
