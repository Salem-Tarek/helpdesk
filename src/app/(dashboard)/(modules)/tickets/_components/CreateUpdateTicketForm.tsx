"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import { useState } from 'react'
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

import { createTicket, updateTicket } from "../_services/tickets.service"
import type { CreateTicketPayload } from "../_types/index"
import { useToast } from "@/hooks/useToast"

const fields: FormFieldConfig[] = [
    {
        name: "subject",
        label: "Subject",
        type: "text",
        placeholder: "Enter ticket subject",
        isRequired: true,
        size: 2,
        rules: z.string().min(3, "Subject must be at least 3 characters"),
    },
    {
        name: "description",
        label: "Description",
        type: "textarea",
        placeholder: "Describe the customer's issue...",
        rows: 6,
        isRequired: true,
        size: 2,
        rules: z.string().min(10, "Description must be at least 10 characters"),
    },
    {
        name: "customerId",
        label: "Customer",
        type: "select",
        placeholder: "Select customer",
        isRequired: true,
        size: 1,
        options: [
            { label: "Ahmed Mohamed", value: "1" },
            { label: "Sara Ali", value: "2" },
            { label: "Omar Hassan", value: "3" },
        ],
        rules: z.any().refine(v => v !== null && v !== undefined, 'please select a customer'),
    },
    {
        name: "priority",
        label: "Priority",
        type: "select",
        placeholder: "Select priority",
        isRequired: true,
        size: 1,
        options: [
            { label: "Low", value: "low" },
            { label: "Medium", value: "medium" },
            { label: "High", value: "high" },
        ],
        rules: z.any().refine(v => v !== null && v !== undefined, 'please select a periority'),
    },
];

type CreateUpdateTicketForm = {
    defaultValues?: any,
    isEdit?: boolean,
    id?: string | number
}

export default function CreateUpdateTicketForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateTicketForm) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const { showSuccessToaster, showErrorToaster } = useToast();

    async function handleSubmit(
        data: CreateTicketPayload,
        { reset }: { reset: (values?: any) => void }
    ) {
        try {
            setIsLoading(true);
            const action = isEdit ? updateTicket(id, data) : createTicket(data);
            const response = await action;

            if (response.data.id) {
                showSuccessToaster(response.message)
                reset();
                router.push(`/tickets/${response.data.id}`);
            }
        } catch (error) {
            console.error("Failed to create ticket:", error);
        }
        finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createTicketForm"
                fields={fields}
                defaultValues={defaultValues}
                isPending={isLoading}
                onSubmit={handleSubmit}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}