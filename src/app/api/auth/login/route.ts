
import { NextResponse } from "next/server";

import { fetcher, FetchError } from "@/lib/fetcher";
import type { LoginBackendResponse } from "@/app/(auth)/_types";

export async function POST(request: Request) {
    const body = await request.json();

    try {
        const data = await fetcher<LoginBackendResponse>("/auth/login", {
            method: "POST",
            body: JSON.stringify(body),
        });
        const response = NextResponse.json({
            user: data.user,
            message: data.message ?? "Logged in successfully",
        });

        response.cookies.set("session", data.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
        });

        return response;

    } catch (error) {
        if (error instanceof FetchError) {
            return NextResponse.json(
                error.data ?? { message: error.message },
                { status: error.status }
            );
        }

        return NextResponse.json(
            {
                message:
                    error instanceof Error
                        ? error.message
                        : "Login failed",
            },
            { status: 500 }
        );
    }
}
