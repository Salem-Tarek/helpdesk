"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "@/components/shared/ConfirmModal"
import { useToast } from "@/hooks/useToast"
import { useDeleteCustomer } from "../_hooks/useCustomers";
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'

type CustomerActionsProps = {
    customer: {
        id: string | number;
        name: string;
    };
};

export default function CustomerActions({ customer }: CustomerActionsProps) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<CustomerActionsProps["customer"] | null>(null);
    const { showSuccessToaster, showErrorToaster } = useToast();
    const router = useRouter()
    const { mutate: deleteCustomer, isPending: isDeleting } = useDeleteCustomer();

    const handleDelete = () => {
        if (selectedItem?.id) {
            deleteCustomer(selectedItem.id, {
                onSuccess: (res) => {
                    setSelectedItem(null);
                    setIsConfirmOpen(false);
                    showSuccessToaster(res.message);
                    router.push("/customers")
                },
                onError: (error) => {
                    setIsConfirmOpen(false);
                    showErrorToaster(error?.message);
                },
            });
        }
    };

    return (
        <>
            <Link
                href={`/customers/${customer.id}/edit`}
                className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
                <Pencil size={14} />
                Edit
            </Link>

            <Button
                type="button"
                onClick={() => {
                    setSelectedItem(customer);
                    setIsConfirmOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-md bg-destructive px-3 py-1.5 text-sm font-medium text-white hover:bg-destructive/90"
            >
                <Trash2 size={14} />
                Delete
            </Button>

            <ConfirmModal
                open={isConfirmOpen}
                onOpenChange={setIsConfirmOpen}
                modalHeader="Delete Customer"
                isPending={isDeleting}
                message={
                    <p>
                        Are you sure you want to delete{" "}
                        <b className="font-bold text-destructive">{selectedItem?.subject}</b>{" "}
                        customer ?
                    </p>
                }
                onConfirm={handleDelete}
            />
        </>
    );
}