
"use client";

import type { ReactNode } from "react";
import { PaginationProps } from "@/types/api"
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
    emptyMessage = "No data found.",
    addBtnText = "Add New Item",
    addBtnHref = "",
    toolbar,
    pagination,
}: GenericTableProps<T>) {

    return (
        <div className="space-y-4">
            {
                toolbar &&
                (
                    <>
                        <div>{toolbar}</div>
                        {addBtnHref && (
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
                                (pagination.page - 1) * pagination.limit + 1,
                                pagination.totalItems
                            )}–${Math.min(
                                pagination.page * pagination.limit,
                                pagination.totalItems
                            )} of ${pagination.totalItems}`}
                    </p>

                    <div className="flex items-center gap-2">
                        <Button
                            disabled={pagination.page <= 1}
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
                            disabled={pagination.page >= pagination.totalPages}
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
