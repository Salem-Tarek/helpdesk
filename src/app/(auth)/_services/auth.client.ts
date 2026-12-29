import { fetcher } from "@/lib/fetcher";
import type { LoginPayload, LoginResponse, CurrentUserResponse, LogoutResponse } from '../_types/index'

function persistClientUser(user?: { id: string; role: string } | null) {
    if (typeof window === "undefined") return;
    try {
        if (user) {
            window.sessionStorage.setItem(
                "helpdesk_user",
                JSON.stringify({ id: user.id, role: user.role })
            );
        } else {
            window.sessionStorage.removeItem("helpdesk_user");
        }
    } catch {
        // Ignore storage errors
    }
}

export async function login(payload: LoginPayload) {
    const res = await fetcher<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(payload),
    });
    persistClientUser(res.user);
    return res;
}

export async function getCurrentUser() {
    const res = await fetcher<CurrentUserResponse>("/api/auth/me", {
        method: "GET",
    });
    persistClientUser(res.user);
    return res;
}

export async function logout() {
    const res = await fetcher<LogoutResponse>("/api/auth/logout", {
        method: "POST",
    });
    persistClientUser(null);
    return res;
}