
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

type GenericTableProps<T> = {
    data: T[];
    columns: Column<T>[];
    rowKey: (row: T) => string | number;
    emptyMessage?: string;
};

export default function GenericTable<T,>({
    data,
    columns,
    rowKey,
    emptyMessage = "No data found.",
}: GenericTableProps<T>) {
    return (
        <div className="overflow-hidden rounded-xl border bg-white">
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
                                colSpan={columns.length}
                                className="h-32 text-center text-sm text-muted-foreground"
                            >
                                {emptyMessage}
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    );
}
