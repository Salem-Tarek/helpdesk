
import * as React from "react";

import { Input } from "@/components/ui/input";
import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type InputFieldProps = React.ComponentProps<"input"> & {
    label: string;
    error?: string;
    hint?: string;
};

function InputField({
    id,
    label,
    error,
    hint,
    required,
    className,
    ...props
}: InputFieldProps) {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    return (
        <Field>
            <FieldLabel htmlFor={inputId}>
                {label}
                {required && <span className="text-destructive">*</span>}
            </FieldLabel>

            <Input
                id={inputId}
                required={required}
                aria-invalid={!!error}
                aria-describedby={[
                    hint ? `${inputId}-hint` : "",
                    error ? `${inputId}-error` : "",
                ]
                    .filter(Boolean)
                    .join(" ") || undefined}
                className={className}
                {...props}
            />

            {hint && (
                <FieldDescription id={`${inputId}-hint`}>
                    {hint}
                </FieldDescription>
            )}

            {error && (
                <FieldError id={`${inputId}-error`}>
                    {error}
                </FieldError>
            )}
        </Field>
    );
}

export { InputField };
