
import * as React from "react";

import { Textarea } from "@/components/ui/textarea";
import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type TextareaFieldProps = React.ComponentProps<"textarea"> & {
    label: string;
    error?: string;
    hint?: string;
};

function TextareaField({
    id,
    label,
    error,
    hint,
    required,
    className,
    ...props
}: TextareaFieldProps) {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;

    return (
        <Field>
            <FieldLabel htmlFor={textareaId}>
                {label}
                {required && <span className="text-destructive">*</span>}
            </FieldLabel>

            <Textarea
                id={textareaId}
                required={required}
                aria-invalid={!!error}
                aria-describedby={[
                    hint ? `${textareaId}-hint` : "",
                    error ? `${textareaId}-error` : "",
                ]
                    .filter(Boolean)
                    .join(" ") || undefined}
                className={className}
                {...props}
            />

            {hint && (
                <FieldDescription id={`${textareaId}-hint`}>
                    {hint}
                </FieldDescription>
            )}

            {error && (
                <FieldError id={`${textareaId}-error`}>
                    {error}
                </FieldError>
            )}
        </Field>
    );
}

export { TextareaField };
