import type { TicketsQueryParams } from "@/app/(dashboard)/(modules)/tickets/_types";

export const queryKeys = {
    tickets: {
        all: ['tickets'] as const,
        list: (params: TicketsQueryParams) => ['tickets', 'list', params] as const,
        detail: (id: string | number) => ['tickets', 'detail', id],
        stats: ['tickets', 'stats'] as const
    }
}