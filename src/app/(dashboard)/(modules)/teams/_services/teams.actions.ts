"use server";

import { fetcher } from "@/lib/fetcher";
import type { CreateTeamPayload, TeamMutationResponse, UpdateTeamServiceParam } from "../_types/index";
import { revalidatePath } from "next/cache";


export async function createTeam(payload: CreateTeamPayload) {

    const res = await fetcher<TeamMutationResponse>("/agents", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    revalidatePath("/agents");

    return res;
}

export async function updateTeam({ id, payload }: UpdateTeamServiceParam) {
    const res = await fetcher<TeamMutationResponse>(`/agents/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/agents");
    return res;
}

export async function deleteTeam(id: string | number) {
    const res = await fetcher<TeamMutationResponse>(`/agents/${id}`, {
        method: "DELETE",
    });

    revalidatePath("/agents");
    return res;
}
