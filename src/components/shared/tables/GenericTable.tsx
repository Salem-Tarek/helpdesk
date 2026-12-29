"use client";

import type { ReactNode } from "react";
import { PaginationProps } from "@/types"
import Link from "next/link";
import { Plus } from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";
import { permissions } from "@/config/constants/index";

type Role = keyof typeof permissions;

export type Column<T> = {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    className?: string;
};

type GenericTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    rowKey: (row: T) => string | number;
    isLoading?: boolean;
    hasRoleToManageAdd?: boolean;
    skeletonRows?: number;
    emptyMessage?: string;
    addBtnText?: string;
    addBtnHref?: string;
    toolbar?: ReactNode;
    pagination?: PaginationProps;
};

export default function GenericTable<T,>({
    data,
    columns,
    rowKey,
    isLoading = false,
    hasRoleToManageAdd,
    skeletonRows,
    emptyMessage = "No data found.",
    addBtnText = "New Item",
    addBtnHref = "",
    toolbar,
    pagination,
}: GenericTableProps<T>) {
    // Match the page size so the table height stays stable while loading
    const rowsToShow = skeletonRows ?? pagination?.limit ?? 5;

    return (
        <div className="space-y-4">
            {
                toolbar &&
                (
                    <>
                        <div>{toolbar}</div>
                        {addBtnHref && hasRoleToManageAdd && (
                            <div className="flex justify-end mt-4">
                                <Link href={addBtnHref}>
                                    <Button>
                                        <Plus />
                                        {addBtnText}
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </>
                )
            }

            <div
                className="overflow-x-auto rounded-xl border bg-white"
                aria-busy={isLoading}
            >
                <Table>
                    <TableHeader>
                        <TableRow className="bg-slate-50 hover:bg-slate-50">
                            {columns.map((column) => (
                                <TableHead
                                    key={column.key}
                                    className={`h-12 font-semibold text-[#0F172A] ${column.className ?? ""}`}
                                >
                                    {column.header}
                                </TableHead>
                            ))}
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {isLoading ? (
                            Array.from({ length: rowsToShow }).map((_, rowIndex) => (
                                <TableRow key={`skeleton-${rowIndex}`} className="hover:bg-transparent">
                                    {columns.map((column) => (
                                        <TableCell
                                            key={column.key}
                                            className={column.className}
                                        >
                                            <Skeleton className="h-5 w-full max-w-[160px]" />
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : data.length > 0 ? (
                            data.map((row) => (
                                <TableRow
                                    key={rowKey(row)}
                                    className="transition-colors hover:bg-slate-50/70"
                                >
                                    {columns.map((column) => (
                                        <TableCell
                                            key={column.key}
                                            className={column.className}
                                        >
                                            {column.render(row)}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={Math.max(columns.length, 1)}
                                    className="h-32 text-center text-sm text-muted-foreground"
                                >
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {pagination && (
                <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                    {isLoading ? (
                        <Skeleton className="h-5 w-40" />
                    ) : (
                        <p className="text-sm text-slate-500">
                            {pagination.totalItems === 0
                                ? "No results"
                                : `Showing ${Math.min(
                                    (pagination.page - 1) * pagination.limit + 1,
                                    pagination.totalItems
                                )}–${Math.min(
                                    pagination.page * pagination.limit,
                                    pagination.totalItems
                                )} of ${pagination.totalItems}`}
                        </p>
                    )}

                    <div className="flex items-center gap-2">
                        <Button
                            disabled={isLoading || pagination.page <= 1}
                            onClick={() =>
                                pagination.onPageChange(pagination.page - 1)
                            }
                            variant="outline"
                        >
                            Previous
                        </Button>

                        <span className="text-sm text-slate-600">
                            Page {pagination.page} of {pagination.totalPages || 1}
                        </span>

                        <Button
                            disabled={isLoading || pagination.page >= pagination.totalPages}
                            onClick={() =>
                                pagination.onPageChange(pagination.page + 1)
                            }
                            variant="outline"
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}