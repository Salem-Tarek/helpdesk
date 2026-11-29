import { fetcher } from "@/lib/fetcher";
import type { TicketsResponse, TicketsQueryParams } from "../_types/index";

export async function getTickets(
    params: TicketsQueryParams,
    signal?: AbortSignal
) {
    console.log(
        `[getTickets] Executing on: ${typeof window === "undefined" ? "SERVER" : "CLIENT"
        }`
    );

    return fetcher<TicketsResponse>(`/tickets`, { params, signal, cache: "no-store" });
}
