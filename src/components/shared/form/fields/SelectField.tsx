
import * as React from "react";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type SelectOption = {
    label: string;
    value: string;
};

type SelectFieldProps = Omit<
    React.ComponentProps<typeof Select<string, boolean>>,
    "children"
> & {
    label: string;
    options: SelectOption[];
    placeholder?: string;
    error?: string;
    hint?: string;
};

function SelectField({
    id,
    label,
    options,
    placeholder = "Select an option",
    error,
    hint,
    required,
    ...props
}: SelectFieldProps) {
    const generatedId = React.useId();
    const selectId = id ?? generatedId;

    return (
        <Field>
            <FieldLabel htmlFor={selectId}>
                {label}
                {required && <span className="text-destructive">*</span>}
            </FieldLabel>

            <Select items={options} required={required} {...props}>
                <SelectTrigger
                    id={selectId}
                    aria-invalid={!!error}
                    aria-describedby={[
                        hint ? `${selectId}-hint` : "",
                        error ? `${selectId}-error` : "",
                    ]
                        .filter(Boolean)
                        .join(" ") || undefined}
                    className="w-full"
                >
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>

                <SelectContent alignItemWithTrigger={false}>
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {hint && (
                <FieldDescription id={`${selectId}-hint`}>
                    {hint}
                </FieldDescription>
            )}

            {error && (
                <FieldError id={`${selectId}-error`}>
                    {error}
                </FieldError>
            )}
        </Field>
    );
}

export { SelectField };
