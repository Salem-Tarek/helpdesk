import type { TicketsQueryParams } from "@/app/(dashboard)/(modules)/tickets/_types";
import type { CustomersQueryParams } from "@/app/(dashboard)/(modules)/customers/_types";
import type { AgentsQueryParams } from "@/app/(dashboard)/(modules)/agents/_types";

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
    agents: {
        all: ['agents'] as const,
        list: (params: AgentsQueryParams) => ['agents', 'list', params] as const,
        detail: (id: string | number) => ['agents', 'detail', id],
        stats: ['agents', 'stats'] as const
    },
    teams: {
        all: ['teams'] as const,
        list: (params: AgentsQueryParams) => ['teams', 'list', params] as const,
        detail: (id: string | number) => ['teams', 'detail', id],
        stats: ['teams', 'stats'] as const
    },
}

export const permissions = {
    admin: {
        canViewTickets: true,
        canManageTickets: true,

        canViewCustomers: true,
        canManageCustomers: true,

        canViewAgents: true,
        canManageAgents: true,

        canViewTeams: true,
        canManageTeams: true,
    },

    agent: {
        canViewTickets: true,
        canManageTickets: false,

        canViewCustomers: false,
        canManageCustomers: false,

        canViewAgents: false,
        canManageAgents: false,

        canViewTeams: false,
        canManageTeams: false,
    },
} as const;