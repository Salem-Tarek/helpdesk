import { fetcher } from "@/lib/fetcher";
import type {
    CustomersResponse,
    CustomersQueryParams,
    CreateCustomerPayload,
    CustomerMutationResponse,
    UpdateCustomerServiceParam,
} from "../_types/index";

export async function getCustomers(
    params: CustomersQueryParams,
    signal?: AbortSignal
) {
    return fetcher<CustomersResponse>(`/customers`, { params, signal, cache: "no-store" });
}

export function createCustomer(payload: CreateCustomerPayload) {
    return fetcher<CustomerMutationResponse>("/customers", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function updateCustomer({ id, payload }: UpdateCustomerServiceParam) {
    return fetcher<CustomerMutationResponse>(`/customers/${id}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
    });
}

export function deleteCustomer(id: string | number) {
    return fetcher<CustomerMutationResponse>(`/customers/${id}`, {
        method: "DELETE",
    });
}
