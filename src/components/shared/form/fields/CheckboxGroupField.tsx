
import * as React from "react";

import { Checkbox } from "@/components/ui/checkbox";

import {
    Field,
    FieldLabel,
    FieldTitle,
    FieldDescription,
    FieldError,
} from "@/components/ui/field";

type CheckboxOption = {
    label: string;
    value: string;
    disabled?: boolean;
};

type CheckboxGroupFieldProps = {
    label: string;
    options: CheckboxOption[];
    value: string[];
    onValueChange: (value: string[]) => void;
    error?: string;
    hint?: string;
};

function CheckboxGroupField({
    label,
    options,
    value,
    onValueChange,
    error,
    hint,
}: CheckboxGroupFieldProps) {
    const generatedId = React.useId();

    function handleChange(optionValue: string, checked: boolean) {
        const nextValue = checked
            ? [...value, optionValue]
            : value.filter((item) => item !== optionValue);

        onValueChange(nextValue);
    }

    return (
        <Field>
            <FieldTitle>{label}</FieldTitle>

            {options.map((option, index) => {
                const optionId = `${generatedId}-${index}`;

                return (
                    <Field key={option.value} orientation="horizontal">
                        <Checkbox
                            id={optionId}
                            checked={value.includes(option.value)}
                            disabled={option.disabled}
                            aria-invalid={!!error}
                            onCheckedChange={(checked) =>
                                handleChange(option.value, checked === true)
                            }
                        />

                        <FieldLabel htmlFor={optionId}>
                            {option.label}
                        </FieldLabel>
                    </Field>
                );
            })}

            {hint && <FieldDescription>{hint}</FieldDescription>}

            {error && <FieldError>{error}</FieldError>}
        </Field>
    );
}

export { CheckboxGroupField };
