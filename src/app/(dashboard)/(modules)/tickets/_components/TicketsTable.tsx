
"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

import ConfirmModal from "@/components/shared/ConfirmModal"
import GenericTable from "@/components/shared/tables/GenericTable";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
import { useToast } from "@/hooks/useToast"

import { permissions } from "@/config/constants/index";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";

type Role = keyof typeof permissions;

import type {
    Ticket,
    TicketStatusFilter,
    TicketPriorityFilter,
    TicketCategoryFilter,
    TicketsQueryParams,
} from "../_types";

import {
    TICKET_STATUSES,
    TICKET_PRIORITIES,
    TICKET_CATEGORIES,
    getTicketsColumns
} from "../_constants";

import { useTickets, useDeleteTicket } from '../_hooks/useTickets'

const statusOptions = [
    { value: "all", label: "Filter by status" },
    ...TICKET_STATUSES,
]

const priorityOptions = [
    { value: "all", label: "Filter by priority" },
    ...TICKET_PRIORITIES,
]

const categoryOptions = [
    { value: "all", label: "Filter by category" },
    ...TICKET_CATEGORIES,
]

export default function TicketsTable() {

    const { showSuccessToaster, showErrorToaster } = useToast();
    const searchParams = useSearchParams();
    const search = searchParams.get("search") ?? "";
    const statusParam = searchParams.get("status") ?? "all";
    const priorityParam = searchParams.get("priority") ?? "all";
    const categoryParam = searchParams.get("category") ?? "all";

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
    const category: TicketCategoryFilter = TICKET_CATEGORIES.some(
        (item) => item.value === categoryParam
    )
        ? (categoryParam as TicketCategoryFilter)
        : "all";
    const currentPage = Math.max(
        1,
        Number(searchParams.get("page") ?? "1") || 1
    );
    const pageSize = Math.max(
        10,
        Number(searchParams.get("limit") ?? "10") || 10
    );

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
        if (category && category !== "all") {
            params.category = category;
        }
        return params;
    }, [currentPage, pageSize, search, status, priority, category]);

    const { data, isFetching, isError, error } = useTickets(queryParams);
    const { mutate: deleteTicket, isPending: isDeleting } = useDeleteTicket()

    const { data: userData } = useGetCurrentUser();

    const currentRole = userData?.user?.role as Role | undefined;

    if (isError) {
        if (error instanceof FetchError && (error.status === 403 || error.status === 401)) {
            return <AccessDenied message={error.message} />;
        }

        return (
            <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6 text-center text-sm text-destructive">
                {error?.message || "Failed to load tickets."}
            </div>
        );
    }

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

    const [searchInput, setSearchInput] = useState(search);
    const lastPushedSearchRef = useRef(search);

    useEffect(() => {
        if (search !== lastPushedSearchRef.current) {
            lastPushedSearchRef.current = search;
            setSearchInput(search);
        }
    }, [search]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchInput !== search) {
                lastPushedSearchRef.current = searchInput;
                updateSearchParams("search", searchInput, true);
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [searchInput, search]);

    // Reset page when filters change
    const handleSearchChange = (value: string) => {
        setSearchInput(value);
    };

    const handleStatusChange = (value: string | null) => {
        updateSearchParams("status", value ?? "all");
    };

    const handlePriorityChange = (value: string | null) => {
        updateSearchParams("priority", value ?? "all");
    };

    const handleCategoryChange = (value: string | null) => {
        updateSearchParams("category", value ?? "all");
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
        ...(category !== "all"
            ? [{
                key: "category",
                label: `Category: ${TICKET_CATEGORIES.find((item) => item.value === category)?.label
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

    const [selectedItem, setSelectedItem] = useState<Ticket | null>(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const columns = getTicketsColumns({
        onDelete: (ticket: Ticket) => {
            setSelectedItem(ticket);
            setIsConfirmOpen(true);
        },
        canManageActions: currentRole && permissions[currentRole].canManageTickets,
    });

    const handleDelete = () => {
        if (selectedItem?.id) {
            deleteTicket(selectedItem?.id, {
                onSuccess: (res) => {
                    setSelectedItem(null);
                    setIsConfirmOpen(false);
                    showSuccessToaster(res.message);
                },
                onError: (error) => {
                    setIsConfirmOpen(false);
                    showErrorToaster(error?.message)
                }
            })
        }
    }

    return (
        <>
            <ConfirmModal
                open={isConfirmOpen}
                onOpenChange={setIsConfirmOpen}
                modalHeader="Delete Ticket"
                isPending={isDeleting}
                message={(
                    <p>
                        Are you sure you want to delete <b className="font-bold text-destructive">{selectedItem?.subject}</b> ticket ?
                    </p>
                )}
                onConfirm={handleDelete}
            />
            <GenericTable
                data={tickets}
                columns={columns}
                rowKey={(ticket) => ticket.id}
                isLoading={isFetching || isDeleting}
                hasRoleToManageAdd={currentRole && permissions[currentRole].canManageTickets}
                emptyMessage="No tickets found."
                addBtnText="New Task"
                addBtnHref="/tickets/create"
                toolbar={
                    <>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Input
                                placeholder="Search tickets..."
                                value={searchInput}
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
                                <SelectContent alignItemWithTrigger={false}>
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
                                <SelectContent alignItemWithTrigger={false}>
                                    {priorityOptions.map((item) => (
                                        <SelectItem key={item.value} value={item.value}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select
                                items={categoryOptions}
                                value={category}
                                onValueChange={handleCategoryChange}
                            >
                                <SelectTrigger className="w-full sm:w-44">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent alignItemWithTrigger={false}>
                                    {categoryOptions.map((item) => (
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
        </>
    );
}
