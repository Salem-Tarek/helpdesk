"use client";
import { useMemo } from 'react'
import { useRouter } from "next/navigation";
import { z } from "zod";
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

import type { CreateTeamPayload, CreateUpdateTeamFormProps, TeamMutationResponse } from "../_types/index"
import { useToast } from "@/hooks/useToast"
import type { FieldValues, UseFormReset } from "react-hook-form";
import { useCreateTeam, useUpdateTeam } from "../_hooks/useTeams"
import { useAgents } from "@/app/(dashboard)/(modules)/agents/_hooks/useAgents"
import {
    TEAM_CATEGORIES,
} from "../_constants";


export default function CreateUpdateTeamForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateTeamFormProps) {
    const { data, isFetching, isError } = useAgents({
        limit: 'all',
        access: true
    });

    const agentOptions = useMemo(
        () => data?.data?.map((item) => ({ label: item.name, value: item.id })) ?? [],
        [data]
    );

    const fields = useMemo<FormFieldConfig[]>(
        () => [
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
                name: "category",
                label: "Category",
                type: "select",
                placeholder: "Select category",
                isRequired: true,
                options: TEAM_CATEGORIES,
                rules: z.any().refine(v => v !== null && v !== undefined, 'please select a category'),
            },
            {
                name: "agents",
                label: "Agents",
                type: "select",
                placeholder: isFetching ? "Fetching agents..." : "Select agents",
                disabled: isFetching,
                isRequired: false,
                isMultiple: true,
                options: agentOptions,
            },
            {
                name: "status",
                label: "Status",
                type: "select",
                placeholder: "Select status",
                isRequired: true,
                options: [
                    { label: 'Active', value: 'active' },
                    { label: 'Inactive', value: 'inactive' },
                ],
                rules: z.any().refine(v => v !== null && v !== undefined, 'please select a status'),
            },
            {
                name: "description",
                label: "Description",
                type: "textarea",
                placeholder: "Describe the team",
                rows: 6,
                isRequired: true,
                size: 2,
                rules: z.string().min(10, "Description must be at least 10 characters"),
            },
        ],
        [agentOptions, isFetching]
    )

    const router = useRouter();
    const { showSuccessToaster, showErrorToaster } = useToast();
    const { mutate: createTeam, isPending: isCreating } = useCreateTeam();
    const { mutate: updateTeam, isPending: isUpdating } = useUpdateTeam();

    async function handleSubmit(
        data: FieldValues,
        { reset }: { reset: UseFormReset<FieldValues> }
    ) {
        const payload = data as CreateTeamPayload;

        const options = {
            onSuccess: (response: TeamMutationResponse) => {
                showSuccessToaster(response.message)
                // reset();
                // router.push(`/teams/${response.data.id}`);
                router.push(`/teams`);
            },
            onError: (error: Error) => {
                showErrorToaster(error?.message || "Something went wrong")
            }
        }

        if (isEdit) {
            updateTeam({ id, payload }, options)
        } else {
            createTeam(payload, options)
        }
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createTeamForm"
                fields={fields}
                defaultValues={defaultValues}
                isPending={isCreating || isUpdating}
                onSubmit={handleSubmit}
                onClickCancel={() => router.push(`/teams`)}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}