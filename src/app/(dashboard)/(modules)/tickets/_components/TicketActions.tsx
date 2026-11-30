"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "@/components/shared/ConfirmModal"
import { useToast } from "@/hooks/useToast"
import { useDeleteTicket } from "../_hooks/useTickets";
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'

type TicketActionsProps = {
    ticket: {
        id: string | number;
        subject: string;
    };
};

export default function TicketActions({ ticket }: TicketActionsProps) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState<TicketActionsProps["ticket"] | null>(null);
    const { showSuccessToaster, showErrorToaster } = useToast();
    const router = useRouter()
    const { mutate: deleteTicket, isPending: isDeleting } = useDeleteTicket();

    const handleDelete = () => {
        if (selectedTicket?.id) {
            deleteTicket(selectedTicket.id, {
                onSuccess: (res) => {
                    setSelectedTicket(null);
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
                    setSelectedTicket(ticket);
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
                        Are you sure you want to delete{" "}
                        <b className="font-bold text-destructive">{selectedTicket?.subject}</b>{" "}
                        ticket ?
                    </p>
                }
                onConfirm={handleDelete}
            />
        </>
    );
}