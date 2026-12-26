import { http, HttpResponse } from "msw";
import { agents } from "@/app/(dashboard)/(modules)/agents/_mock/data";
import type { AuthUser, LoginPayload } from "../_types/index";

const SESSION_COOKIE = "mock_session";

// Never send the password back to the client
const toAuthUser = ({ id, name, email, role }: AuthUser): AuthUser => ({
    id,
    name,
    email,
    role,
});

export const handlers = [
    http.post("*/auth/login", async ({ request }) => {
        const body = (await request.json()) as LoginPayload;

        const email = body.email?.trim().toLowerCase();
        const password = body.password;

        if (!email || !password) {
            return HttpResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            );
        }

        const user = agents.find(
            (u) => u.email.toLowerCase() === email && password === 'test@123'
        );

        if (!user) {
            return HttpResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }

        return HttpResponse.json(
            { data: toAuthUser(user), message: "Logged in successfully" },
            {
                status: 200,
                headers: {
                    "Set-Cookie": `${SESSION_COOKIE}=${user.id}; Path=/; SameSite=Lax`,
                },
            }
        );
    }),

    http.get("*/auth/me", ({ cookies }) => {
        const user = agents.find((u) => u.id === cookies[SESSION_COOKIE]);

        if (!user) {
            return HttpResponse.json(
                { message: "Unauthenticated" },
                { status: 401 }
            );
        }

        return HttpResponse.json({ data: toAuthUser(user) });
    }),

    http.post("*/auth/logout", () => {
        return HttpResponse.json(
            { message: "Logged out successfully" },
            {
                status: 200,
                headers: {
                    "Set-Cookie": `${SESSION_COOKIE}=; Path=/; Max-Age=0`,
                },
            }
        );
    }),
];