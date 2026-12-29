
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
    Agent,
    AgentStatusFilter,
    AgentsQueryParams,
} from "../_types";

import {
    AGENT_STATUSES,
    AGENT_ROLES,
    getAgentsColumns
} from "../_constants";

import { useAgents, useDeleteAgent } from '../_hooks/useAgents'

const statusOptions = [
    { value: "all", label: "Filter by status" },
    ...AGENT_STATUSES,
]

const roleOptions = [
    { value: "all", label: "Filter by role" },
    ...AGENT_ROLES,
]

export default function AgentsTable() {

    const { showSuccessToaster, showErrorToaster } = useToast();
    const searchParams = useSearchParams();
    const search = searchParams.get("search") ?? "";
    const statusParam = searchParams.get("status") ?? "all";
    const roleParam = searchParams.get("role") ?? "all";

    const status: AgentStatusFilter = AGENT_STATUSES.some(
        (item) => item.value === statusParam
    )
        ? (statusParam as AgentStatusFilter)
        : "all";

    const role: AgentStatusFilter = AGENT_STATUSES.some(
        (item) => item.value === roleParam
    )
        ? (roleParam as AgentStatusFilter)
        : "all";

    const currentPage = Math.max(
        1,
        Number(searchParams.get("page") ?? "1") || 1
    );
    const pageSize = Math.max(
        10,
        Number(searchParams.get("limit") ?? "10") || 10
    );

    const queryParams: AgentsQueryParams = useMemo(() => {
        const params: AgentsQueryParams = {
            page: currentPage,
            limit: pageSize,
        };
        if (search.trim()) {
            params.search = search.trim();
        }
        if (status && status !== "all") {
            params.status = status;
        }
        return params;
    }, [currentPage, pageSize, search, status]);

    const { data, isFetching, isError, error } = useAgents(queryParams);
    const { mutate: deleteAgent, isPending: isDeleting } = useDeleteAgent()

    if (isError) {
        if (error instanceof FetchError && (error.status === 403 || error.status === 401)) {
            return <AccessDenied message={error.message} />;
        }

        return (
            <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6 text-center text-sm text-destructive">
                {error?.message || "Failed to load agents."}
            </div>
        );
    }

    const agents: Agent[] = data?.data ?? [];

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
        const url = queryString ? `/agents?${queryString}` : "/agents";

        if (replace) {
            window.history.replaceState(null, "", url);
        } else {
            window.history.pushState(null, "", url);
        }
    }

    // Pagination calculations
    const totalItems = data?.pagination?.totalItems ?? agents.length;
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

    const handleRoleChange = (value: string | null) => {
        updateSearchParams("role", value ?? "all");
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
                label: `Status: ${AGENT_STATUSES.find((item) => item.value === status)?.label
                    }`,
            }]
            : []),
    ];

    const handleRemoveFilter = (key: string): void => {
        if (key == 'all_filters') {
            window.history.pushState(null, "", '/agents')
        } else {
            updateSearchParams(key, "")
        }
    }

    const [selectedItem, setSelectedItem] = useState<Agent | null>(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    const { data: userData } = useGetCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageAgents = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageAgents
    );

    const columns = getAgentsColumns({
        onDelete: (agent: Agent) => {
            setSelectedItem(agent);
            setIsConfirmOpen(true);
        },
        canManageActions: canManageAgents,
    });

    const handleDelete = () => {
        if (selectedItem?.id) {
            deleteAgent(selectedItem?.id, {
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
                modalHeader="Delete Agent"
                isPending={isDeleting}
                message={(
                    <p>
                        Are you sure you want to delete <b className="font-bold text-destructive"> {selectedItem?.name} </b> agent ?
                    </p>
                )}
                onConfirm={handleDelete}
            />
            <GenericTable
                data={agents}
                columns={columns}
                rowKey={(agent) => agent.id}
                isLoading={isFetching || isDeleting}
                hasRoleToManageAdd={canManageAgents}
                emptyMessage="No agents found."
                addBtnText="New Agent"
                addBtnHref="/agents/create"
                toolbar={
                    <>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Input
                                placeholder="Search agent by name, email, phone ..."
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
                                items={roleOptions}
                                value={role}
                                onValueChange={handleRoleChange}
                            >
                                <SelectTrigger className="w-full sm:w-44">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent alignItemWithTrigger={false}>
                                    {roleOptions.map((item) => (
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
