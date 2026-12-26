"use client";

import { useMutation } from "@tanstack/react-query"
import { login } from "../_services/auth.client"

export function useAuth() {
    return useMutation({
        mutationFn: login,
    });
}