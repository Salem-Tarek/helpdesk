"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import ConfirmModal from "@/components/shared/ConfirmModal"
import { useToast } from "@/hooks/useToast"
import { useDeleteAgent } from "../_hooks/useAgents";
import { Button } from "@/components/ui/button"
import { useRouter } from 'next/navigation'
import { permissions } from "@/config/constants/index";
import { useGetCurrentUser } from "@/app/(auth)/_hooks/useAuth";

type Role = keyof typeof permissions;

type AgentActionsProps = {
    agent: {
        id: string | number;
        name: string;
    };
};

export default function AgentActions({ agent }: AgentActionsProps) {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<AgentActionsProps["agent"] | null>(null);
    const { showSuccessToaster, showErrorToaster } = useToast();
    const router = useRouter()
    const { mutate: deleteAgent, isPending: isDeleting } = useDeleteAgent();
    const { data: userData } = useGetCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageAgents = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageAgents
    );

    if (!canManageAgents) {
        return null;
    }

    const handleDelete = () => {
        if (selectedItem?.id) {
            deleteAgent(selectedItem.id, {
                onSuccess: (res) => {
                    setSelectedItem(null);
                    setIsConfirmOpen(false);
                    showSuccessToaster(res.message);
                    router.push("/agents")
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
                href={`/agents/${agent.id}/edit`}
                className="inline-flex items-center gap-2 rounded-md border bg-white px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
                <Pencil size={14} />
                Edit
            </Link>

            <Button
                type="button"
                onClick={() => {
                    setSelectedItem(agent);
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
                modalHeader="Delete Agent"
                isPending={isDeleting}
                message={
                    <p>
                        Are you sure you want to delete
                        <b className="font-bold text-destructive"> {selectedItem?.name} </b>
                        agent ?
                    </p>
                }
                onConfirm={handleDelete}
            />
        </>
    );
}