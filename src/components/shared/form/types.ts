// import type { InputHTMLAttributes } from "react";
import type { z } from "zod";

export type Option = {
    value: string;
    label: string;
};

// type NativeInputType = Exclude<
//     NonNullable<InputHTMLAttributes<HTMLInputElement>["type"]>,
//     "checkbox" | "radio" | "file"
// >;
type NativeInputType =
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week"
    | "color"
    | "range"
    | "hidden";

type BaseFieldConfig = {
    name: string;
    label: string;
    isRequired?: boolean;
    rules?: z.ZodType;
    placeholder?: string;
    hint?: string;
    disabled?: boolean;
    size?: number;
};

type InputFieldConfig = BaseFieldConfig & {
    type?: NativeInputType;
    min?: string | number;
    max?: string | number;
    minDateFrom?: string;
    maxDateFrom?: string;
};

type TextareaFieldConfig = BaseFieldConfig & {
    type: "textarea";
    rows?: number;
};

type SelectFieldConfig = BaseFieldConfig & {
    type: "select";
    options: Option[];
    isMultiple?: boolean;
};

type CheckboxFieldConfig = BaseFieldConfig & {
    type: "checkbox";
};

type CheckboxGroupFieldConfig = BaseFieldConfig & {
    type: "checkbox-group";
    options: Option[];
};

type RadioFieldConfig = BaseFieldConfig & {
    type: "radio";
    options: Option[];
};

type SwitchFieldConfig = BaseFieldConfig & {
    type: "switch";
};

type fileFieldConfig = BaseFieldConfig & {
    type: "file";
    accept: string
};

export type FormFieldConfig =
    | InputFieldConfig
    | TextareaFieldConfig
    | SelectFieldConfig
    | CheckboxFieldConfig
    | CheckboxGroupFieldConfig
    | RadioFieldConfig
    | SwitchFieldConfig
    | fileFieldConfig;