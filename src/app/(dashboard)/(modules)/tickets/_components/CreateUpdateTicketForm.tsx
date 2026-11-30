"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

import type { CreateTicketPayload, CreateUpdateTicketFormProps, TicketMutationResponse } from "../_types/index"
import { useToast } from "@/hooks/useToast"
import type { FieldValues, UseFormReset } from "react-hook-form";
import { useCreateTicket, useUpdateTicket } from "../_hooks/useTickets"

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
        rules: z.enum(["low", "medium", "high"], {
            error: "Please select a priority",
        }),
    },
];

export default function CreateUpdateTicketForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateTicketFormProps) {
    const router = useRouter();
    const { showSuccessToaster, showErrorToaster } = useToast();
    const { mutate: createTicket, isPending: isCreating } = useCreateTicket();
    const { mutate: updateTicket, isPending: isUpdating } = useUpdateTicket();

    async function handleSubmit(
        data: FieldValues,
        { reset }: { reset: UseFormReset<FieldValues> }
    ) {
        const payload = data as CreateTicketPayload;

        const options = {
            onSuccess: (response: TicketMutationResponse) => {
                showSuccessToaster(response.message)
                // reset();
                // router.push(`/tickets/${response.data.id}`);
                router.push(`/tickets`);
            },
            onError: (error: Error) => {
                showErrorToaster(error?.message || "Something went wrong")
            }
        }

        if (isEdit) {
            updateTicket({ id, payload }, options)
        } else {
            createTicket(payload, options)
        }
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createTicketForm"
                fields={fields}
                defaultValues={defaultValues}
                isPending={isCreating || isUpdating}
                onSubmit={handleSubmit}
                onClickCancel={() => router.push(`/tickets`)}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}