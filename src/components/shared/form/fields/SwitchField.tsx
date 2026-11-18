
import * as React from "react";

import { Switch } from "@/components/ui/switch";
import {
    Field,
    FieldLabel,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type SwitchFieldProps = React.ComponentProps<typeof Switch> & {
    label: string;
    error?: string;
    hint?: string;
};

function SwitchField({
    id,
    label,
    error,
    hint,
    ...props
}: SwitchFieldProps) {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;

    return (
        <Field orientation="horizontal">
            <Switch
                id={switchId}
                aria-invalid={!!error}
                aria-describedby={[
                    hint ? `${switchId}-hint` : "",
                    error ? `${switchId}-error` : "",
                ]
                    .filter(Boolean)
                    .join(" ") || undefined}
                {...props}
            />

            <div className="flex flex-col gap-1">
                <FieldLabel htmlFor={switchId}>
                    {label}
                </FieldLabel>

                {hint && (
                    <FieldDescription id={`${switchId}-hint`}>
                        {hint}
                    </FieldDescription>
                )}

                {error && (
                    <FieldError id={`${switchId}-error`}>
                        {error}
                    </FieldError>
                )}
            </div>
        </Field>
    );
}

export { SwitchField };
