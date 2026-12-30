import "server-only";

import { fetcher, FetchError } from "@/lib/fetcher";
import { CustomersResponse, CustomersStats, CustomerResponse, CustomersQueryParams } from "../_types/index";
import { API_URL } from "@/config/api";

export async function getCustomers(params: CustomersQueryParams, signal?: AbortSignal) {
    return fetcher<CustomersResponse>(`${API_URL}/customers`, { params, signal, cache: "no-store" });
}

export async function getCustomer(id: string | number) {
    try {
        return await fetcher<CustomerResponse>(`${API_URL}/customer/${id}`);
    } catch (error) {
        if (error instanceof FetchError && error.status === 404) {
            return null;
        }

        throw error;
    }
}

export async function getCustomersStats() {
    return fetcher<CustomersStats>(`${API_URL}/customers/stats`, {
        cache: "no-store",
    });
}
