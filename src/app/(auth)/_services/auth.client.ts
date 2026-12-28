import { fetcher } from "@/lib/fetcher";
import type { LoginPayload, LoginResponse, CurrentUserResponse, LogoutResponse } from '../_types/index'

export function login(payload: LoginPayload) {
    return fetcher<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
}

export function getCurrentUser() {
    return fetcher<CurrentUserResponse>("/api/auth/me", {
        method: "GET",
    });
}

export function logout() {
    return fetcher<LogoutResponse>("/api/auth/logout", {
        method: "POST",
    });
}