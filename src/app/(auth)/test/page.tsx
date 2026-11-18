"use client";

import * as React from "react";

import { InputField } from "@/components/shared/form/fields/InputField"
import { TextareaField } from "@/components/shared/form/fields/TextareaField"
import { SelectField } from "@/components/shared/form/fields/SelectField"
import { CheckboxField } from "@/components/shared/form/fields/CheckboxField"
import { RadioGroupField } from "@/components/shared/form/fields/RadioGroupField"
import { CheckboxGroupField } from "@/components/shared/form/fields/CheckboxGroupField"
import { SwitchField } from "@/components/shared/form/fields/SwitchField"


export default function Test() {
    const [statuses, setStatuses] = React.useState<string[]>([]);
    return (
        <div className='mx-4'>
            <h1>
                Hello Login Page
            </h1>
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