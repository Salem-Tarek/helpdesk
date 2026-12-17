
"use client";

import { useEffect, useMemo, useRef } from "react";
import type { FieldValues, DefaultValues, Resolver, SubmitHandler, UseFormReset, UseFormSetValue } from "react-hook-form";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle } from 'lucide-react';

import type { FormFieldConfig } from "./types";

import { Button } from "@/components/ui/button";

import { InputField } from "./fields/InputField";
import { TextareaField } from "./fields/TextareaField";
import { SelectField } from "./fields/SelectField";
import { CheckboxField } from "./fields/CheckboxField";
import { CheckboxGroupField } from "./fields/CheckboxGroupField";
import { RadioGroupField } from "./fields/RadioGroupField";
import { SwitchField } from "./fields/SwitchField";

type FormBuilderProps = {
    id?: string;
    fields: FormFieldConfig[];
    defaultValues?: DefaultValues<FieldValues>;
    onSubmit: (
        data: FieldValues,
        helpers: { reset: UseFormReset<FieldValues> }
    ) => void;
    isPending?: boolean;
    submitLabel?: string;
    cancelLabel?: string;
    showSubmitBtn?: boolean;
    showCancelBtn?: boolean;
    onClickCancel?: () => void;
    onValuesChange?: (
        values: FieldValues,
        helpers: { name?: string; setValue: UseFormSetValue<FieldValues> }
    ) => void;
};

function getFieldSizeClass(size?: number) {
    switch (size) {
        case 1:
            return "md:col-span-1";
        case 2:
        default:
            return "col-span-full";
    }
}

export default function FormBuilder({
    id = "formBuilder",
    fields,
    defaultValues,
    onSubmit,
    isPending = false,
    submitLabel = "Save",
    cancelLabel = "Cancel",
    showSubmitBtn = true,
    showCancelBtn = true,
    onClickCancel,
    onValuesChange,
}: FormBuilderProps) {

    // Build the validation schema from the field configuration
    const schema = useMemo(() => {
        const shape = Object.fromEntries(
            fields.map((field) => [
                field.name,
                field.rules ?? z.any(),
            ])
        );

        return z.object(shape);
    }, [fields]);

    const {
        register,
        control,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors },
    } = useForm<FieldValues>({
        resolver: zodResolver(schema) as Resolver<FieldValues>,
        defaultValues,
    });

    // Notify parent when form values change (e.g. for dependent fields)
    useEffect(() => {
        if (!onValuesChange) return;
        const subscription = watch((values, { name }) => {
            onValuesChange(values, { name, setValue });
        });
        return () => subscription.unsubscribe();
    }, [watch, setValue, onValuesChange]);

    // Update form values only when defaultValues content actually changes
    const prevDefaultValuesRef = useRef<string | undefined>(undefined);
    useEffect(() => {
        if (!defaultValues) return;
        const serialized = JSON.stringify(defaultValues);
        if (serialized !== prevDefaultValuesRef.current) {
            prevDefaultValuesRef.current = serialized;
            reset(defaultValues);
        }
    }, [defaultValues, reset]);

    const handleFormSubmit: SubmitHandler<FieldValues> = (data) => {
        onSubmit(data, { reset });
    };

    return (
        <form
            id={id}
            onSubmit={handleSubmit(handleFormSubmit)}
            className="space-y-6"
            noValidate
        >
            <fieldset
                disabled={isPending}
                className="m-0 grid min-w-0 grid-cols-1 gap-4 border-0 p-0 md:grid-cols-2"
            >
                {fields.map((field) => {
                    const error = errors[field.name]?.message as string | undefined;

                    let fieldElement;

                    switch (field.type) {
                        case "textarea":
                            fieldElement = (
                                <TextareaField
                                    label={field.label}
                                    placeholder={field.placeholder}
                                    hint={field.hint}
                                    rows={field.rows}
                                    required={field.isRequired}
                                    disabled={field.disabled}
                                    error={error}
                                    {...register(field.name)}
                                />
                            );
                            break;

                        case "select":
                            fieldElement = (
                                <Controller
                                    name={field.name}
                                    control={control}
                                    render={({ field: controllerField }) => (
                                        <SelectField
                                            name={controllerField.name}
                                            label={field.label}
                                            options={field.options}
                                            placeholder={field.placeholder}
                                            hint={field.hint}
                                            required={field.isRequired}
                                            disabled={field.disabled}
                                            isMultiple={field.isMultiple}
                                            error={error}
                                            value={controllerField.value ?? (field.isMultiple ? [] : "")}
                                            onValueChange={controllerField.onChange}
                                        />
                                    )}
                                />
                            );
                            break;

                        case "checkbox":
                            fieldElement = (
                                <Controller
                                    name={field.name}
                                    control={control}
                                    render={({ field: controllerField }) => (
                                        <CheckboxField
                                            name={controllerField.name}
                                            label={field.label}
                                            hint={field.hint}
                                            disabled={field.disabled}
                                            error={error}
                                            checked={!!controllerField.value}
                                            onCheckedChange={controllerField.onChange}
                                        />
                                    )}
                                />
                            );
                            break;

                        case "checkbox-group":
                            fieldElement = (
                                <Controller
                                    name={field.name}
                                    control={control}
                                    render={({ field: controllerField }) => (
                                        <CheckboxGroupField
                                            label={field.label}
                                            options={field.options}
                                            hint={field.hint}
                                            error={error}
                                            value={controllerField.value ?? []}
                                            onValueChange={controllerField.onChange}
                                        />
                                    )}
                                />
                            );
                            break;

                        case "radio":
                            fieldElement = (
                                <Controller
                                    name={field.name}
                                    control={control}
                                    render={({ field: controllerField }) => (
                                        <RadioGroupField
                                            name={controllerField.name}
                                            label={field.label}
                                            options={field.options}
                                            hint={field.hint}
                                            disabled={field.disabled}
                                            error={error}
                                            value={controllerField.value ?? ""}
                                            onValueChange={controllerField.onChange}
                                        />
                                    )}
                                />
                            );
                            break;

                        case "switch":
                            fieldElement = (
                                <Controller
                                    name={field.name}
                                    control={control}
                                    render={({ field: controllerField }) => (
                                        <SwitchField
                                            name={controllerField.name}
                                            label={field.label}
                                            hint={field.hint}
                                            disabled={field.disabled}
                                            error={error}
                                            checked={!!controllerField.value}
                                            onCheckedChange={controllerField.onChange}
                                        />
                                    )}
                                />
                            );
                            break;

                        case "date":
                            fieldElement = (
                                <InputField
                                    label={field.label}
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    hint={field.hint}
                                    required={field.isRequired}
                                    disabled={field.disabled}
                                    error={error}
                                    min={field.min}
                                    max={field.max}
                                    {...register(field.name)}
                                />
                            );
                            break;

                        case "file":
                            fieldElement = (
                                <InputField
                                    label={field.label}
                                    type={field.type}
                                    placeholder={field.placeholder}
                                    hint={field.hint}
                                    required={field.isRequired}
                                    disabled={field.disabled}
                                    accept={field.accept}
                                    error={error}
                                    {...register(field.name)}
                                />
                            );
                            break;

                        default:
                            fieldElement = (
                                <InputField
                                    label={field.label}
                                    type={field.type ?? "text"}
                                    placeholder={field.placeholder}
                                    hint={field.hint}
                                    required={field.isRequired}
                                    disabled={field.disabled}
                                    error={error}
                                    {...register(field.name)}
                                />
                            );
                    }

                    return (
                        <div
                            key={field.name}
                            className={getFieldSizeClass(field.size)}
                        >
                            {fieldElement}
                        </div>
                    );
                })}
            </fieldset>
            <div className="flex mt-4 gap-2 justify-end">
                {showCancelBtn && (
                    <Button
                        type="button"
                        disabled={isPending}
                        className="px-6"
                        variant="destructive"
                        onClick={onClickCancel}
                    >
                        {cancelLabel}
                    </Button>
                )}
                {showSubmitBtn && (
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="px-6"
                    >
                        {isPending && (
                            <LoaderCircle className="animate-spin" />
                        )}
                        {submitLabel}
                    </Button>
                )}
            </div>
        </form>
    );
}
