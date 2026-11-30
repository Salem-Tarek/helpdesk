"use client";

import * as React from "react";

import { Button } from '@/components/ui/button'
import ConfirmModal from "@/components/shared/ConfirmModal"

import { InputField } from "@/components/shared/form/fields/InputField"
import { TextareaField } from "@/components/shared/form/fields/TextareaField"
import { SelectField } from "@/components/shared/form/fields/SelectField"
import { CheckboxField } from "@/components/shared/form/fields/CheckboxField"
import { RadioGroupField } from "@/components/shared/form/fields/RadioGroupField"
import { CheckboxGroupField } from "@/components/shared/form/fields/CheckboxGroupField"
import { SwitchField } from "@/components/shared/form/fields/SwitchField"
import FormBuilder from "@/components/shared/form/FormBuilder"

import { z } from "zod";

export default function Test() {
    const [statuses, setStatuses] = React.useState<string[]>([]);
    const [open, setOpen] = React.useState<boolean>(false);

    return (
        <div className='mx-4'>
            <h1 className="my-4">
                Hello Login Page
            </h1>
            <Button className="mb-4" onClick={() => setOpen(true)}>
                Delete User
            </Button>

            <ConfirmModal
                open={open}
                onOpenChange={setOpen}
                modalHeader="Delete User"
                message={(<p>Are you sure you want to <b className="text-destructive">delete</b> this user ?</p>)}
                confirmBtnText="Delete"
                cancelBtnText="Cancel"
                onConfirm={() => {
                    console.log("Confirmed deletion");
                    setOpen(false);
                }}
            />
            <div className="border border-primary p-4">
                <FormBuilder
                    id="userForm"
                    fields={[
                        {
                            name: "name",
                            label: "Name",
                            type: "text",
                            placeholder: "Full name",
                            isRequired: true,
                            size: 1,
                            rules: z.string().min(3, "Name must be at least 3 characters"),
                        },
                        {
                            name: "email",
                            label: "Email",
                            type: "email",
                            placeholder: "Email address",
                            isRequired: true,
                            size: 1,
                            rules: z.string().email("Enter a valid email"),
                        },
                        {
                            name: "role",
                            label: "Role",
                            type: "select",
                            placeholder: "Select role",
                            options: [
                                { value: "admin", label: "Admin" },
                                { value: "agent", label: "Agent" },
                                { value: "customer", label: "Customer" },
                            ],
                            rules: z.string().min(1, "Role is required"),
                        },
                        {
                            name: "message",
                            label: "Message",
                            type: "textarea",
                            placeholder: "Write your message...",
                            rows: 4,
                            // rules: z.string().min(10, "Message is too short"),
                        },
                    ]}
                    defaultValues={{
                        name: "",
                        email: "",
                        role: "",
                        message: "",
                    }}
                    onSubmit={(data, { reset }) => {
                        console.log(data);
                        reset();
                    }}
                    submitLabel="Create User"
                />
            </div>
            <SwitchField
                label="Email notifications"
                name="notifications"
                defaultChecked
                hint="Receive updates about your tickets."
            />
            <div className="grid grid-cols-2 gap-2">
                <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    error="Please enter a valid email"
                />
                <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    disabled
                    placeholder="Enter your email"
                />
                <SelectField
                    label="Priority"
                    name="priority"
                    placeholder="Select priority"
                    options={[
                        { label: "Low", value: "low" },
                        { label: "Medium", value: "medium" },
                        { label: "High", value: "high" },
                    ]}
                />
                <CheckboxGroupField
                    label="Ticket statuses"
                    value={statuses}
                    onValueChange={setStatuses}
                    options={[
                        { label: "Open", value: "open" },
                        { label: "Pending", value: "pending" },
                        { label: "Resolved", value: "resolved" },
                    ]}
                />
                <CheckboxField
                    label="Remember me"
                    name="remember"
                    hint="Keep me logged in on this device."
                />
                <RadioGroupField
                    label="Ticket priority"
                    name="priority"
                    defaultValue="medium"
                    options={[
                        { label: "Low", value: "low" },
                        { label: "Medium", value: "medium" },
                        { label: "High", value: "high" },
                    ]}
                    hint="Choose the ticket priority."
                />
                <TextareaField
                    label="Description"
                    name="description"
                    placeholder="Describe your issue..."
                    rows={8}
                    hint="Provide as much detail as possible."
                    error="Description is required"
                />
            </div>
        </div>
    )
}