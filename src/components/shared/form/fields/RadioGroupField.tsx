
import * as React from "react";

import {
    RadioGroup,
    RadioGroupItem,
} from "@/components/ui/radio-group";

import {
    Field,
    FieldLabel,
    FieldTitle,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type RadioOption = {
    label: string;
    value: string;
    disabled?: boolean;
};

type RadioGroupFieldProps = Omit<
    React.ComponentProps<typeof RadioGroup>,
    "children"
> & {
    label: string;
    options: RadioOption[];
    error?: string;
    hint?: string;
    orientation?: "vertical" | "horizontal";
};

function RadioGroupField({
    label,
    options,
    error,
    hint,
    orientation = "vertical",
    ...props
}: RadioGroupFieldProps) {
    const generatedId = React.useId();

    return (
        <Field>
            <FieldTitle>{label}</FieldTitle>

            <RadioGroup
                aria-invalid={!!error}
                className={
                    orientation === "horizontal"
                        ? "flex flex-wrap gap-4"
                        : "flex flex-col gap-3"
                }
                {...props}
            >
                {options.map((option, index) => {
                    const optionId = `${generatedId}-${index}`;

                    return (
                        <Field key={option.value} orientation="horizontal">
                            <RadioGroupItem
                                id={optionId}
                                value={option.value}
                                disabled={option.disabled}
                            />

                            <FieldLabel htmlFor={optionId}>
                                {option.label}
                            </FieldLabel>
                        </Field>
                    );
                })}
            </RadioGroup>

            {hint && <FieldDescription>{hint}</FieldDescription>}

            {error && <FieldError>{error}</FieldError>}
        </Field>
    );
}

export { RadioGroupField };
