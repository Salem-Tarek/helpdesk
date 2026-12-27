import { fetcher } from "@/lib/fetcher";
import type { LoginPayload, LoginResponse, AuthUser } from '../_types/index'

export function login(payload: LoginPayload) {
    return fetcher<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function getCurrentUser() {
    return fetcher<AuthUser>("/api/auth/me", {
        method: "GET",
    });
}