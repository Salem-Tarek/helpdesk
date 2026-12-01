import type { TicketsQueryParams } from "@/app/(dashboard)/(modules)/tickets/_types";
import type { CustomersQueryParams } from "@/app/(dashboard)/(modules)/customers/_types";

export const queryKeys = {
    tickets: {
        all: ['tickets'] as const,
        list: (params: TicketsQueryParams) => ['tickets', 'list', params] as const,
        detail: (id: string | number) => ['tickets', 'detail', id],
        stats: ['tickets', 'stats'] as const
    },
    customers: {
        all: ['customers'] as const,
        list: (params: CustomersQueryParams) => ['customers', 'list', params] as const,
        detail: (id: string | number) => ['customers', 'detail', id],
        stats: ['customers', 'stats'] as const
    },
}