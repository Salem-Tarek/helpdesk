"use server";

import { fetcher } from "@/lib/fetcher";
import type { CreateAgentPayload, AgentMutationResponse, UpdateAgentServiceParam } from "../_types/index";
import { revalidatePath } from "next/cache";

export async function createAgent(payload: CreateAgentPayload) {

    const res = await fetcher<AgentMutationResponse>("/agents", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    revalidatePath("/agents");

    return res;
}

export async function updateAgent({ id, payload }: UpdateAgentServiceParam) {
    const res = await fetcher<AgentMutationResponse>(`/agents/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/agents");
    return res;
}

export async function deleteAgent(id: string | number) {
    const res = await fetcher<AgentMutationResponse>(`/agents/${id}`, {
        method: "DELETE",
    });

    revalidatePath("/agents");
    return res;
}
