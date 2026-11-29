
"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectLabel,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import GenericTable, {
    type Column,
} from "@/components/shared/tables/GenericTable";
import { PaginationProps } from "@/types"

import type {
    Ticket,
    TicketStatusFilter,
    TicketPriorityFilter,
    TicketsQueryParams,
} from "../_types";

import {
    TICKET_STATUSES,
    TICKET_PRIORITIES,
} from "../_constants";

import { useTickets } from '../_hooks/useTickets'

const statusStyles: Record<TicketStatusFilter, string> = {
    open: "border-blue-200 bg-blue-50 text-blue-700",
    in_progress: "border-amber-200 bg-amber-50 text-amber-700",
    closed: "border-green-200 bg-green-50 text-green-700",
    all: ''
};

const priorityStyles: Record<TicketPriorityFilter, string> = {
    low: "border-slate-200 bg-slate-50 text-slate-600",
    medium: "border-amber-200 bg-amber-50 text-amber-700",
    high: "border-red-200 bg-red-50 text-red-700",
    all: ''
};

const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());

const columns: Column<Ticket>[] = [
    {
        key: "subject",
        header: "Ticket",
        render: (ticket) => (
            <div className="max-w-xs">
                <Link
                    href={`/tickets/${ticket.id}`}
                    className="font-medium text-primary hover:underline"
                >
                    {ticket.subject}
                </Link>
                <p className="mt-1 truncate text-xs text-[#64748B]">
                    {ticket.description}
                </p>
            </div>
        ),
    },
    {
        key: "customer",
        header: "Customer",
        render: (ticket) => (
            <div>
                <p className="font-medium text-slate-700">
                    {ticket.customer.name}
                </p>
                <p className="text-xs text-slate-500">
                    {ticket.customer.email}
                </p>
            </div>
        ),
    },
    {
        key: "priority",
        header: "Priority",
        render: (ticket) => (
            <Badge variant="outline" className={priorityStyles[ticket.priority]}>
                {formatLabel(ticket.priority)}
            </Badge>
        ),
    },
    {
        key: "status",
        header: "Status",
        render: (ticket) => (
            <Badge variant="outline" className={statusStyles[ticket.status]}>
                {formatLabel(ticket.status)}
            </Badge>
        ),
    },
    {
        key: "created_at",
        header: "Created",
        render: (ticket) => (
            <span className="whitespace-nowrap text-sm text-slate-600">
                {new Intl.DateTimeFormat("en", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                }).format(new Date(ticket.created_at))}
            </span>
        ),
    },
];

const statusOptions = [
    { value: "all", label: "Filter by status" },
    ...TICKET_STATUSES,
]

const priorityOptions = [
    { value: "all", label: "Filter by priority" },
    ...TICKET_PRIORITIES,
]

export default function TicketsTable() {

    const searchParams = useSearchParams();

    const search = searchParams.get("search") ?? "";
    const statusParam = searchParams.get("status") ?? "all";
    const priorityParam = searchParams.get("priority") ?? "all";

    const status: TicketStatusFilter = TICKET_STATUSES.some(
        (item) => item.value === statusParam
    )
        ? (statusParam as TicketStatusFilter)
        : "all";

    const priority: TicketPriorityFilter = TICKET_PRIORITIES.some(
        (item) => item.value === priorityParam
    )
        ? (priorityParam as TicketPriorityFilter)
        : "all";
    const currentPage = Math.max(
        1,
        Number(searchParams.get("page") ?? "1") || 1
    );

    const pageSize = 10;

    const queryParams: TicketsQueryParams = useMemo(() => {
        const params: TicketsQueryParams = {
            page: currentPage,
            limit: pageSize,
        };
        if (search.trim()) {
            params.search = search.trim();
        }
        if (status && status !== "all") {
            params.status = status;
        }
        if (priority && priority !== "all") {
            params.priority = priority;
        }
        return params;
    }, [currentPage, pageSize, search, status, priority]);

    const { data, isFetching, isError, error } = useTickets(queryParams);

    if (isFetching) return <p>Loading...</p>;

    if (isError) return <p>Error loading tickets</p>;

    const tickets: Ticket[] = data?.data ?? [];

    function updateSearchParams(
        key: string,
        value: string,
        replace = false,
    ) {
        const params = new URLSearchParams(searchParams.toString());

        if (!value || value === "all" || (key === "page" && value === "1")) {
            params.delete(key);
        } else {
            params.set(key, value);
        }

        if (key !== "page") {
            params.delete("page");
        }

        const queryString = params.toString();
        const url = queryString ? `/tickets?${queryString}` : "/tickets";

        if (replace) {
            window.history.replaceState(null, "", url);
        } else {
            window.history.pushState(null, "", url);
        }
    }

    // Pagination calculations
    const totalItems = data?.pagination?.totalItems ?? tickets.length;
    const totalPages = data?.pagination?.totalPages ?? Math.max(1, Math.ceil(totalItems / pageSize));

    // Reset page when filters change
    const handleSearchChange = (value: string) => {
        updateSearchParams("search", value)
    };

    const handleStatusChange = (value: string | null) => {
        updateSearchParams("status", value ?? "all");
    };

    const handlePriorityChange = (value: string | null) => {
        updateSearchParams("priority", value ?? "all");
    };

    const handlePageChange = (page: number) => {
        updateSearchParams("page", String(page));
    };

    const activeFilters = [
        ...(search
            ? [{ key: "search", label: `Search: ${search}` }]
            : []),

        ...(status !== "all"
            ? [{
                key: "status",
                label: `Status: ${TICKET_STATUSES.find((item) => item.value === status)?.label
                    }`,
            }]
            : []),

        ...(priority !== "all"
            ? [{
                key: "priority",
                label: `Priority: ${TICKET_PRIORITIES.find((item) => item.value === priority)?.label
                    }`,
            }]
            : []),
    ];

    const handleRemoveFilter = (key: string): void => {
        if (key == 'all_filters') {
            window.history.pushState(null, "", '/tickets')
        } else {
            updateSearchParams(key, "")
        }
    }

    return (
        <GenericTable
            data={tickets}
            columns={columns}
            rowKey={(ticket) => ticket.id}
            emptyMessage="No tickets found."
            addBtnText="New Task"
            addBtnHref="/tickets/create"
            toolbar={
                <>
                    <div className="flex flex-col gap-3 sm:flex-row">
                        <Input
                            placeholder="Search tickets..."
                            value={search}
                            onChange={(event) =>
                                handleSearchChange(event.target.value)
                            }
                            className="sm:max-w-xs"
                        />

                        <Select
                            items={statusOptions}
                            value={status}
                            onValueChange={handleStatusChange}
                        >
                            <SelectTrigger className="w-full sm:w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {statusOptions.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select
                            items={priorityOptions}
                            value={priority}
                            onValueChange={handlePriorityChange}
                        >
                            <SelectTrigger className="w-full sm:w-44">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {priorityOptions.map((item) => (
                                    <SelectItem key={item.value} value={item.value}>
                                        {item.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="mt-4">
                        {activeFilters.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm text-slate-500">
                                    Active filters:
                                </span>

                                {activeFilters.map((filter) => (
                                    <Badge
                                        key={filter.key}
                                        variant="secondary"
                                        className="gap-1 py-1"
                                    >
                                        {filter.label}
                                        <button
                                            type="button"
                                            aria-label={`Remove ${filter.key} filter`}
                                            onClick={() => handleRemoveFilter(filter.key)}
                                            className="cursor-pointer rounded-full hover:bg-primary/20"
                                        >
                                            <X className="size-3" />
                                        </button>
                                    </Badge>
                                ))}
                                <Badge
                                    key={'all_filters'}
                                    variant="destructive"
                                    className="gap-1 py-1"
                                >
                                    Remove All
                                    <button
                                        type="button"
                                        aria-label={`Remove all filter`}
                                        onClick={() => handleRemoveFilter('all_filters')}
                                        className="cursor-pointer rounded-full hover:bg-destructive/20"
                                    >
                                        <X className="size-3" />
                                    </button>
                                </Badge>
                            </div>
                        )}
                    </div>
                </>
            }
            pagination={{
                page: currentPage,
                limit: pageSize,
                totalPages: totalPages,
                totalItems: totalItems,
                onPageChange: handlePageChange,
            }}
        />
    );
}
