
"use client";

import type { ReactNode } from "react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

export type Column<T> = {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    className?: string;
};

type PaginationProps = {
    currentPage: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
};

type GenericTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    rowKey: (row: T) => string | number;
    emptyMessage?: string;
    toolbar?: ReactNode;
    pagination?: PaginationProps;
};

export default function GenericTable<T,>({
    data,
    columns,
    rowKey,
    emptyMessage = "No data found.",
    toolbar,
    pagination,
}: GenericTableProps<T>) {
    const totalPages = pagination
        ? Math.ceil(pagination.totalItems / pagination.pageSize)
        : 0;

    return (
        <div className="space-y-4">
            {toolbar && <div>{toolbar}</div>}

            <div className="overflow-x-auto rounded-xl border bg-white">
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
                        {data.length > 0 ? (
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
                    <p className="text-sm text-slate-500">
                        {pagination.totalItems === 0
                            ? "No results"
                            : `Showing ${Math.min(
                                (pagination.currentPage - 1) * pagination.pageSize + 1,
                                pagination.totalItems
                            )}–${Math.min(
                                pagination.currentPage * pagination.pageSize,
                                pagination.totalItems
                            )} of ${pagination.totalItems}`}
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            disabled={pagination.currentPage <= 1}
                            onClick={() =>
                                pagination.onPageChange(pagination.currentPage - 1)
                            }
                            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Previous
                        </button>

                        <span className="text-sm text-slate-600">
                            Page {pagination.currentPage} of {totalPages || 1}
                        </span>

                        <button
                            type="button"
                            disabled={pagination.currentPage >= totalPages}
                            onClick={() =>
                                pagination.onPageChange(pagination.currentPage + 1)
                            }
                            className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
