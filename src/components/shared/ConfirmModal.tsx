
"use client";

import GenericModal from "./GenericModal";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from 'lucide-react';
import type { ReactNode } from 'react'

type ConfirmModalProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    modalHeader?: string;
    message: string | ReactNode;
    confirmBtnText?: string;
    cancelBtnText?: string;
    isPending?: boolean;
};

export default function ConfirmModal({
    open,
    onOpenChange,
    onConfirm,
    modalHeader = "Confirm Action",
    message,
    confirmBtnText = "Confirm",
    cancelBtnText = "Cancel",
    isPending = false,
}: ConfirmModalProps) {
    return (
        <GenericModal
            modalHeader={modalHeader}
            open={open}
            onOpenChange={onOpenChange}
            footer={
                <>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onOpenChange(false)}
                        disabled={isPending}
                    >
                        {cancelBtnText}
                    </Button>

                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={onConfirm}
                        disabled={isPending}
                    >
                        {isPending && (
                            <LoaderCircle className="animate-spin" />
                        )}
                        {confirmBtnText}
                    </Button>
                </>
            }
        >
            <div className="text-sm text-muted-foreground">
                {message}
            </div>
        </GenericModal>
    );
}
