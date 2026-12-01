import { fetcher } from "@/lib/fetcher";
import type { CustomersResponse, CustomersQueryParams } from "../_types/index";

export async function getCustomers(
    params: CustomersQueryParams,
    signal?: AbortSignal
) {
    return fetcher<CustomersResponse>(`/customers`, { params, signal, cache: "no-store" });
}
