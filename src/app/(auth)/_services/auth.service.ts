import "server-only";

import { fetcher } from "@/lib/fetcher";
import type { CurrentUserResponse } from "../_types";

export async function getCurrentUser() {
    try {
        return await fetcher<CurrentUserResponse>("/auth/me", {
            cache: "no-store",
        });
    } catch {
        return null;
    }
}
