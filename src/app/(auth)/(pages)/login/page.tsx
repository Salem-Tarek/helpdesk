
"use client";

import { z } from "zod";
import type { FieldValues } from "react-hook-form";

import FormBuilder from "@/components/shared/form/FormBuilder";
import type { FormFieldConfig } from "@/components/shared/form/types";
import { useLogin } from '../../_hooks/useAuth'
import type { LoginPayload } from '../../_types'
import { useToast } from "@/hooks/useToast"
import { useRouter } from 'next/navigation'


const fields: FormFieldConfig[] = [
    {
        name: "email",
        label: "Email address",
        type: "email",
        isRequired: true,
        rules: z
            .string()
            .min(1, "Email is required")
            .email("Please enter a valid email address"),
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        isRequired: true,
        rules: z.string().min(1, "Password is required"),
    },
];

const defaultValues: LoginPayload = {
    email: "",
    password: "",
};

export default function Login() {
    const { mutate: loginUser, isPending: isSubmitting } = useLogin();
    const { showSuccessToaster, showErrorToaster } = useToast();
    const router = useRouter()

    const handleLogin = (data: FieldValues) => {
        const payload = data as LoginPayload;

        loginUser(payload, {
            onSuccess: (res) => {
                showSuccessToaster(res.message);
                router.push("/dashboard")
            },
            onError: (error) => {
                showErrorToaster(error?.message);
            },
        });
    };

    return (
        <main className="min-h-screen grid lg:grid-cols-2">
            {/* Branding Section */}
            <section className="hidden lg:flex flex-col justify-between bg-brand text-brand-foreground p-12">
                <div className="text-2xl font-bold tracking-tight">
                    HelpDesk<span className="opacity-70">.</span>
                </div>

                <div className="max-w-lg space-y-6">
                    <div className="inline-flex items-center rounded-full border border-current/20 px-4 py-2 text-sm">
                        Support management made simple
                    </div>

                    <h1 className="text-4xl xl:text-5xl font-bold leading-tight">
                        Manage your support team and tickets in one place.
                    </h1>

                    <p className="text-base opacity-80 leading-relaxed">
                        Stay organized, track requests, and deliver better customer
                        support with a workspace designed for your team.
                    </p>
                </div>

                <p className="text-sm opacity-60">
                    © {new Date().getFullYear()} HelpDesk. All rights reserved.
                </p>
            </section>

            {/* Login Section */}
            <section className="flex items-center justify-center bg-background px-6 py-12">
                <div className="w-full max-w-md space-y-8">
                    {/* Mobile Branding */}
                    <div className="lg:hidden text-center">
                        <div className="text-2xl font-bold text-brand">
                            HelpDesk<span className="opacity-70">.</span>
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tight">
                            Welcome back
                        </h2>

                        <p className="text-muted-foreground">
                            Enter your credentials to access your account.
                        </p>
                    </div>

                    {/* Login Form */}
                    <FormBuilder
                        id="loginForm"
                        fields={fields}
                        defaultValues={defaultValues}
                        onSubmit={handleLogin}
                        submitLabel="Sign in"
                        isPending={isSubmitting}
                        showCancelBtn={false}
                    />

                    {/* Footer */}
                    <p className="text-center text-sm text-muted-foreground">
                        Having trouble accessing your account?{" "}
                        <a
                            href="mailto:support@helpdesk.com"
                            className="font-medium text-brand hover:underline"
                        >
                            Contact support
                        </a>
                    </p>
                </div>
            </section>
        </main>
    );
}
