"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";

import type { CreateAgentPayload, CreateUpdateAgentFormProps, AgentMutationResponse } from "../_types/index"
import { useToast } from "@/hooks/useToast"
import type { FieldValues, UseFormReset } from "react-hook-form";
import { useCreateAgent, useUpdateAgent } from "../_hooks/useAgents"
import { useTeams } from "@/app/(dashboard)/(modules)/teams/_hooks/useTeams";
import { AGENT_ROLES, AGENT_STATUSES } from "../_constants";

export default function CreateUpdateAgentForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateAgentFormProps) {
    const { data: teamsData, isFetching: isFetchingTeams } = useTeams({
        limit: "all",
        access: true
    });

    const teamOptions = useMemo(
        () => teamsData?.data?.map((team) => ({ label: team.name, value: team.id })) ?? [],
        [teamsData]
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
            // {
            //     name: "avatar",
            //     label: "Avatar",
            //     type: "file",
            //     placeholder: "Enter avatar",
            //     isRequired: false,
            //     accept: "image/*"
            // },
            {
                name: "role",
                label: "Role",
                type: "select",
                placeholder: "Select role",
                options: AGENT_ROLES,
                isRequired: true,
                rules: z.any().refine(v => v !== null && v !== undefined, 'please select a role'),
            },
            {
                name: "teamId",
                label: "Team",
                type: "select",
                placeholder: isFetchingTeams ? "Loading teams..." : "Select team",
                options: teamOptions,
                isRequired: false,
                disabled: isFetchingTeams,
                rules: z.string().optional().nullable(),
            },
            {
                name: "status",
                label: "Status",
                type: "select",
                placeholder: "Select status",
                options: AGENT_STATUSES,
                isRequired: true,
                rules: z.enum(["active", "inactive"], {
                    error: "Please select a status",
                }),
            },
        ],
        [teamOptions, isFetchingTeams]
    );
    const router = useRouter();
    const { showSuccessToaster, showErrorToaster } = useToast();
    const { mutate: createAgent, isPending: isCreating } = useCreateAgent();
    const { mutate: updateAgent, isPending: isUpdating } = useUpdateAgent();

    async function handleSubmit(
        data: FieldValues,
        { reset }: { reset: UseFormReset<FieldValues> }
    ) {
        const payload = data as CreateAgentPayload;

        const options = {
            onSuccess: (response: AgentMutationResponse) => {
                showSuccessToaster(response.message)
                // reset();
                // router.push(`/agents/${response.data.id}`);
                router.push(`/agents`);
            },
            onError: (error: Error) => {
                showErrorToaster(error?.message || "Something went wrong")
            }
        }

        if (isEdit) {
            updateAgent({ id, payload }, options)
        } else {
            createAgent(payload, options)
        }
    }

    return (
        <div className="rounded-xl border bg-white p-6">
            <FormBuilder
                id="createAgentForm"
                fields={fields}
                defaultValues={defaultValues}
                isPending={isCreating || isUpdating}
                onSubmit={handleSubmit}
                onClickCancel={() => router.push(`/agents`)}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}