"use client";

import { useRouter } from "next/navigation";
import { z } from "zod";
import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CreateTicketPayload, CreateUpdateTicketFormProps, TicketMutationResponse } from "../_types/index"
import { useToast } from "@/hooks/useToast"
import type { FieldValues, UseFormReset, UseFormSetValue } from "react-hook-form";
import { useCreateTicket, useUpdateTicket } from "../_hooks/useTickets"
import { useCustomers } from "@/app/(dashboard)/(modules)/customers/_hooks/useCustomers"
import { useTeams } from "@/app/(dashboard)/(modules)/teams/_hooks/useTeams"
import { TICKET_CATEGORIES, TICKET_STATUSES } from "../_constants";

export default function CreateUpdateTicketForm({ defaultValues = {}, isEdit = false, id = '' }: CreateUpdateTicketFormProps) {
    const [selectedTeamId, setSelectedTeamId] = useState<string>(defaultValues.teamId ?? "");

    useEffect(() => {
        setSelectedTeamId(defaultValues.teamId ?? "");
    }, [defaultValues.teamId]);

    const { data, isFetching } = useCustomers({
        limit: 'all',
        access: true
    });
    const { data: teamsData, isFetching: isFetchingTeams } = useTeams({
        limit: 'all',
        access: true
    });

    const customerOptions = useMemo(
        () => data?.data?.map((item) => ({ label: item.name, value: item.id })) ?? [],
        [data]
    );

    const teamOptions = useMemo(
        () => teamsData?.data?.map((team) => ({ label: team.name, value: team.id })) ?? [],
        [teamsData]
    );

    const selectedTeam = useMemo(
        () => teamsData?.data?.find((team) => String(team.id) === String(selectedTeamId)),
        [teamsData, selectedTeamId]
    );

    const teamAgentOptions = useMemo(
        () => selectedTeam?.agents?.map((agent) => ({ label: agent.name, value: agent.id })) ?? [],
        [selectedTeam]
    );

    const handleValuesChange = useCallback(
        (
            values: FieldValues,
            { name, setValue }: { name?: string; setValue: UseFormSetValue<FieldValues> }
        ) => {
            if (name === "teamId") {
                const nextTeamId = (values.teamId as string) ?? "";
                setSelectedTeamId(nextTeamId);
                setValue("agentId", undefined);

                const matchedTeam = teamsData?.data?.find(
                    (team) => String(team.id) === String(nextTeamId)
                );
                console.log("matchedTeam")
                console.log(matchedTeam)
                setValue("category", matchedTeam?.category ?? undefined);
            }
        },
        [teamsData]
    );

    const fields = useMemo<FormFieldConfig[]>(
        () => [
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
                placeholder: isFetching ? "Loading customers..." : "Select customer",
                isRequired: true,
                disabled: isFetching,
                size: 1,
                options: customerOptions,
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
            {
                name: "teamId",
                label: "Team",
                type: "select",
                placeholder: isFetchingTeams ? "Loading teams..." : "Select team",
                isRequired: true,
                disabled: isFetchingTeams,
                size: 1,
                options: teamOptions,
                rules: z.any().refine(v => v !== null && v !== undefined, 'please select a team'),
            },
            {
                name: "agentId",
                label: "Agent",
                type: "select",
                placeholder: !selectedTeamId
                    ? "Select a team first"
                    : teamAgentOptions.length === 0
                        ? "No agents in this team"
                        : "Select agent",
                isRequired: false,
                disabled: !selectedTeamId || isFetchingTeams || teamAgentOptions.length === 0,
                size: 1,
                options: teamAgentOptions,
                rules: z.string().optional().nullable(),
            },
            // {
            //     name: "category",
            //     label: "Category",
            //     type: "select",
            //     placeholder: "Select category",
            //     isRequired: true,
            //     // disabled: true,
            //     size: 1,
            //     options: TICKET_CATEGORIES,
            //     rules: z.enum(['technical', 'billing', 'general', 'feedback'], {
            //         error: "Please select a category",
            //     }),
            // },
            {
                name: "status",
                label: "Status",
                type: "select",
                placeholder: "Select status",
                isRequired: true,
                // size: 1,
                options: TICKET_STATUSES,
                rules: z.enum(["open", "in_progress", "closed"], {
                    error: "Please select a status",
                }),
            },
        ],
        [customerOptions, isFetching, teamOptions, isFetchingTeams, selectedTeamId, teamAgentOptions]
    )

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
                onValuesChange={handleValuesChange}
                onClickCancel={() => router.push(`/tickets`)}
                submitLabel={isEdit ? "Update" : "Create"}
            />
        </div>
    );
}