"use client";

import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query"
import type { CustomersQueryParams } from "../_types/index"
import { customersQuery } from "../_queries/index"
import { createCustomer, updateCustomer, deleteCustomer } from '../_services/customers.actions'
import { queryKeys } from "@/config/constants/index";

export function useCustomers(params: CustomersQueryParams) {
    return useQuery(customersQuery(params));
}

export function useCreateCustomer() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createCustomer,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
    });
}

export function useUpdateCustomer() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: updateCustomer,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
    });
}

export function useDeleteCustomer() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: deleteCustomer,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.customers.all }),
    });
}