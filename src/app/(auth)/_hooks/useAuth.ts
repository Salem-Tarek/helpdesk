"use client";

import { useMutation, useQuery } from "@tanstack/react-query"
import { login, getCurrentUser, logout } from "../_services/auth.client"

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
    return useMutation({
        mutationFn: logout,
    });
}
