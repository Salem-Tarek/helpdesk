"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";

import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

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

export default function CreateTicketForm() {
    const router = useRouter();

    function handleSubmit(data: Record<string, unknown>) {
        console.log(data);

        // We'll implement the actual creation using a Server Action next.
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createTicketForm"
                fields={fields}
                defaultValues={{}}
                onSubmit={handleSubmit}
                submitLabel="Create Ticket"
            />
        </div>
    );
}