import type { CustomerStatus, Customer, CustomerStatusFilter, CustomerColumnsProps } from "../_types";
import type { Column } from "@/components/shared/tables/GenericTable";

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge";

import Link from "next/link";
import { MoreHorizontalIcon, Trash, Pencil, Eye } from "lucide-react";

const statusStyles: Record<CustomerStatusFilter, string> = {
    active: "border-green-200 bg-green-50 text-green-700",
    inactive: "border-red-200 bg-red-50 text-red-700",
    all: ''
};

export const CUSTOMER_STATUSES: {
    value: CustomerStatus;
    label: string;
}[] = [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
    ];


const formatLabel = (value: string) =>
    value.replaceAll("_", " ").replace(/\b\w/g, (char) => char.toUpperCase());


export function getCustomersColumns({ onDelete, canManageActions }: CustomerColumnsProps): Column<Customer>[] {
    return [
        {
            key: "name",
            header: "Name",
            render: (customer: Customer) => (
                <div className="max-w-xs" >
                    <Link
                        href={`/customers/${customer.id}`}
                        className="font-medium text-primary hover:underline"
                    >
                        {customer.name}
                    </Link>
                </div>
            ),
        },
        {
            key: "email",
            header: "Email",
            render: (customer: Customer) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {customer.email}
                    </p>
                </div>
            ),
        },
        {
            key: "company",
            header: "Company",
            render: (customer: Customer) => (
                <div>
                    <p className="font-medium text-slate-700" >
                        {customer.company}
                    </p>
                </div>
            ),
        },
        {
            key: "status",
            header: "Status",
            render: (customer: Customer) => (
                <Badge variant="outline" className={statusStyles[customer.status]} >
                    {formatLabel(customer.status)}
                </Badge>
            ),
        },
        {
            key: "created_at",
            header: "Created",
            render: (customer: Customer) => (
                <span className="whitespace-nowrap text-sm text-slate-600" >
                    {
                        new Intl.DateTimeFormat("en", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                        }).format(new Date(customer.created_at))
                    }
                </span>
            ),
        },
        {
            key: "actions",
            header: "",
            render: (customer: Customer) => (
                <DropdownMenu>
                    <DropdownMenuTrigger
                        render={
                            <Button variant="ghost" size="icon" className="size-8">
                                <MoreHorizontalIcon />
                                <span className="sr-only">Open menu</span>
                            </Button>
                        }
                    />

                    <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                            <Link
                                className="flex w-full items-center gap-1"
                                href={`/customers/${customer.id}`}
                            >
                                <Eye />
                                View
                            </Link>
                        </DropdownMenuItem>

                        {canManageActions && (
                            <>
                                <DropdownMenuItem>
                                    <Link
                                        className="flex w-full items-center gap-1"
                                        href={`/customers/${customer.id}/edit`}
                                    >
                                        <Pencil />
                                        Edit
                                    </Link>
                                </DropdownMenuItem>

                                <DropdownMenuSeparator />

                                <DropdownMenuItem
                                    className="cursor-pointer"
                                    variant="destructive"
                                    onClick={() => onDelete(customer)}
                                >
                                    <Trash />
                                    Delete
                                </DropdownMenuItem>
                            </>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            ),
        },
    ];
}
