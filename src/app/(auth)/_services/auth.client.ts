import { fetcher } from "@/lib/fetcher";
import { LoginPayload, LoginResponse } from '../_types/index'

export async function login(payload: LoginPayload) {
    // return fetcher<LoginResponse>("/api/auth/login", {
    //     method: "POST",
    //     body: JSON.stringify(payload),
    // });
    const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error("Login failed");
    }

    return response.json();
}