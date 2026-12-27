import { NextResponse } from "next/server";
import { cookies } from "next/headers";

import { fetcher, FetchError } from "@/lib/fetcher";
import type { LoginBackendResponse } from "@/app/(auth)/_types";

export async function GET() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("session")?.value;

        console.log('cookieStore.get("session")')
        console.log(cookieStore.get("session"))
        console.log(token)

        if (!token) {
            return NextResponse.json(
                { message: "Unauthorized" },
                { status: 401 }
            );
        }

        const data = await fetcher<LoginBackendResponse>("/auth/me", {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        return NextResponse.json({
            user: data.user,
            message: data.message ?? "Data fetched successfully",
        });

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
                        : "Failed to fetch current user",
            },
            { status: 500 }
        );
    }
}