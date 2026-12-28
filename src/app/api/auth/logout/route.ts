
import { NextResponse } from "next/server";

import { fetcher, FetchError } from "@/lib/fetcher";
import type { LoginBackendResponse } from "@/app/(auth)/_types";

export async function POST() {

    try {
        const data = await fetcher<LoginBackendResponse>("/auth/logout", {
            method: "POST",
        });

        const response = NextResponse.json({
            message: "Logged out successfully",
        });

        response.cookies.set("session", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 0,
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
