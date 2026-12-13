"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

import type { CreateCustomerPayload, CreateUpdateCustomerFormProps, CustomerMutationResponse } from "../_types/index"
import { useToast } from "@/hooks/useToast"
import type { FieldValues, UseFormReset } from "react-hook-form";
import { useCreateCustomer, useUpdateCustomer } from "../_hooks/useCustomers"
import { CUSTOMER_STATUSES } from "../_constants";

const fields: FormFieldConfig[] = [
    {
        name: "name",
        label: "Name",
        type: "text",
        placeholder: "Enter name",
        isRequired: true,
        // size: 1,
        rules: z.string().min(3, "Name must be at least 3 characters"),
    },
    {
        name: "email",
        label: "Email",
        type: "email",
        placeholder: "Enter email",
        isRequired: true,
        size: 1,
        rules: z.string().min(1, "Email is required").email('Invalid email address'),
    },
    {
        name: "phone",
        label: "Phone",
        type: "text",
        placeholder: "Enter phone",
        isRequired: true,
        size: 1,
        rules: z.string().min(1, "Phone is required"),
    },
    {
        name: "company",
        label: "Company",
        type: "text",
        placeholder: "Enter company",
        isRequired: true,
        // size: 1,
        rules: z.string().min(1, "Company is required"),
    },
    {
        name: "status",
        label: "Status",
        type: "select",
        placeholder: "Select status",
        isRequired: true,
        options: CUSTOMER_STATUSES,
        rules: z.enum(["active", "inactive"], {
            error: "Please select a status",
        }),
    },
];

export default function CreateUpdateCustomerForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateCustomerFormProps) {
    const router = useRouter();
    const { showSuccessToaster, showErrorToaster } = useToast();
    const { mutate: createCustomer, isPending: isCreating } = useCreateCustomer();
    const { mutate: updateCustomer, isPending: isUpdating } = useUpdateCustomer();

    async function handleSubmit(
        data: FieldValues,
        { reset }: { reset: UseFormReset<FieldValues> }
    ) {
        const payload = data as CreateCustomerPayload;

        const options = {
            onSuccess: (response: CustomerMutationResponse) => {
                showSuccessToaster(response.message)
                // reset();
                // router.push(`/customers/${response.data.id}`);
                router.push(`/customers`);
            },
            onError: (error: Error) => {
                showErrorToaster(error?.message || "Something went wrong")
            }
        }

        if (isEdit) {
            updateCustomer({ id, payload }, options)
        } else {
            createCustomer(payload, options)
        }
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createCustomerForm"
                fields={fields}
                defaultValues={defaultValues}
                isPending={isCreating || isUpdating}
                onSubmit={handleSubmit}
                onClickCancel={() => router.push(`/customers`)}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}