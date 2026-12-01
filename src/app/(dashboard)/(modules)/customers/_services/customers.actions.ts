"use server";

import { fetcher } from "@/lib/fetcher";
import type { CreateCustomerPayload, CustomerMutationResponse, UpdateCustomerServiceParam } from "../_types/index";
import { revalidatePath } from "next/cache";

export async function createCustomer(payload: CreateCustomerPayload) {
    console.log("Create Customer Action: started");

    const res = await fetcher<CustomerMutationResponse>("/customers", {
        method: "POST",
        body: JSON.stringify(payload),
    });

    console.log("Create Customer Action: response", res);
    revalidatePath("/customers");

    return res;
}

export async function updateCustomer({ id, payload }: UpdateCustomerServiceParam) {
    const res = await fetcher<CustomerMutationResponse>(`/customers/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });

    revalidatePath("/customers");
    return res;
}

export async function deleteCustomer(id: string | number) {
    const res = await fetcher<CustomerMutationResponse>(`/customers/${id}`, {
        method: "DELETE",
    });

    revalidatePath("/customers");
    return res;
}
