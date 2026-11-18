
import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type CheckboxFieldProps = React.ComponentProps<typeof Checkbox> & {
    label: string;
    error?: string;
    hint?: string;
};

function CheckboxField({
    id,
    label,
    error,
    hint,
    ...props
}: CheckboxFieldProps) {
    const generatedId = React.useId();
    const checkboxId = id ?? generatedId;

    return (
        <Field orientation="horizontal">
            <Checkbox
                id={checkboxId}
                aria-invalid={!!error}
                aria-describedby={[
                    hint ? `${checkboxId}-hint` : "",
                    error ? `${checkboxId}-error` : "",
                ]
                    .filter(Boolean)
                    .join(" ") || undefined}
                {...props}
            />

            <div className="flex flex-col gap-1">
                <FieldLabel htmlFor={checkboxId}>
                    {label}
                </FieldLabel>

                {hint && (
                    <FieldDescription id={`${checkboxId}-hint`}>
                        {hint}
                    </FieldDescription>
                )}

                {error && (
                    <FieldError id={`${checkboxId}-error`}>
                        {error}
                    </FieldError>
                )}
            </div>
        </Field>
    );
}

export { CheckboxField };
