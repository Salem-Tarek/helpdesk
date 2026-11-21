
"use client";

import type { ReactNode } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

type GenericModalProps = {
    modalHeader: string;
    footer?: ReactNode;
    children?: ReactNode;
    modalId?: string;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export default function GenericModal({
    modalHeader = "Modal Header",
    footer,
    children,
    modalId = "defaultModal",
    open,
    onOpenChange,
}: GenericModalProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent id={modalId}>
                <DialogHeader>
                    <DialogTitle>{modalHeader}</DialogTitle>
                </DialogHeader>

                {children ?? (
                    <div className="py-4">
                        <p>Press ESC or click outside to close.</p>
                    </div>
                )}

                {footer && (
                    <DialogFooter>
                        {footer}
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
}
