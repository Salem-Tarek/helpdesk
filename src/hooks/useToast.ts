"use client";

import { toast as shadcnToast } from "@/components/ui/toast";

type ToastStatus = "success" | "error" | "info" | "warning";

export function useToast() {
    function showToaster(message: string, status: ToastStatus = "info", timeout = 5000) {
        shadcnToast.add({
            title: message,
            type: status,
            timeout: timeout
        });
    }

    function showSuccessToaster(message: string) {
        showToaster(message, "success");
    }

    function showErrorToaster(message: string) {
        showToaster(message, "error");
    }

    return {
        showToaster,
        showSuccessToaster,
        showErrorToaster,
    };
}