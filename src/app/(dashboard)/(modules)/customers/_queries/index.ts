import { queryOptions } from "@tanstack/react-query";
import { queryKeys } from "@/config/constants/index";
import { getCustomers } from "../_services/customers.client";
import type { CustomersQueryParams } from "../_types";

export function customersQuery(params: CustomersQueryParams) {
    return queryOptions({
        queryKey: queryKeys.customers.list(params),
        queryFn: ({ signal }) => getCustomers(params, signal),
        staleTime: 60 * 1000,
    });
}