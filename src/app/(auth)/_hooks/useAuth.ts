"use client";

import { useMutation, useQuery } from "@tanstack/react-query"
import { login, getCurrentUser } from "../_services/auth.client"

export function useAuth() {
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