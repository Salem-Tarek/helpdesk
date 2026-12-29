"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { login, getCurrentUser, logout } from "../_services/auth.client"
import { useRouter } from 'next/navigation'

export function useLogin() {
    return useMutation({
        mutationFn: login,
    });
}

export function useGetCurrentUser() {
    return useQuery({
        queryKey: ["auth", "me"],
        queryFn: getCurrentUser,
        retry: false,
    });
}


export function useLogout() {
    const queryClient = useQueryClient();
    const router = useRouter();

    return useMutation({
        mutationFn: logout,

        onSuccess: async () => {
            await queryClient.cancelQueries();

            queryClient.clear();

            router.replace("/login");
            router.refresh();
        },
    });
}
// export function useLogout() {
//     return useMutation({
//         mutationFn: logout,
//     });
// }
