"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "@/components/shared/ConfirmModal"
import { useToast } from "@/hooks/useToast"
import { useDeleteTicket } from "../_hooks/useTickets";
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'
import { permissions } from "@/config/constants/index";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";

type Role = keyof typeof permissions;

type TicketActionsProps = {
    ticket: {
        id: string | number;
        subject: string;
    };
};

export default function TicketActions({ ticket }: TicketActionsProps) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<TicketActionsProps["ticket"] | null>(null);
    const { showSuccessToaster, showErrorToaster } = useToast();
    const router = useRouter()
    const { mutate: deleteTicket, isPending: isDeleting } = useDeleteTicket();
    const { data: userData } = useGetCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageTickets = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageTickets
    );

    if (!canManageTickets) {
        return null;
    }

    const handleDelete = () => {
        if (selectedItem?.id) {
            deleteTicket(selectedItem.id, {
                onSuccess: (res) => {
                    setSelectedItem(null);
                    setIsConfirmOpen(false);
                    showSuccessToaster(res.message);
                    router.push("/tickets")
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
                href={`/tickets/${ticket.id}/edit`}
                className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
                <Pencil size={14} />
                Edit
            </Link>

            <Button
                type="button"
                onClick={() => {
                    setSelectedItem(ticket);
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
                modalHeader="Delete Ticket"
                isPending={isDeleting}
                message={
                    <p>
                        Are you sure you want to delete
                        <b className="font-bold text-destructive"> {selectedItem?.subject} </b> ticket ?
                    </p>
                }
                onConfirm={handleDelete}
            />
        </>
    );
}