import { http, HttpResponse } from "msw";
import { agents } from "@/app/(dashboard)/(modules)/agents/_mock/data";
import { API_URL } from "@/config/api";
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
    http.post(`${API_URL}/auth/login`, async ({ request }) => {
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
            (u) => u.email.toLowerCase() === email && (password === 'test@123' || password === 'password')
        );

        if (!user) {
            return HttpResponse.json(
                { message: "Invalid email or password" },
                { status: 401 }
            );
        }

        return HttpResponse.json(
            {
                user: toAuthUser(user),
                token: `${user.id}-${Date.now()}`,
                message: "Logged in successfully",
            },
            {
                status: 200,
                headers: {
                    "Set-Cookie": `${SESSION_COOKIE}=${user.id}; Path=/; SameSite=Lax`,
                },
            }
        );
    }),

    http.get(`${API_URL}/auth/me`, ({ request, cookies }) => {
        const authHeader = request.headers.get("Authorization");
        const bearerToken = authHeader?.startsWith("Bearer ")
            ? authHeader.slice(7).trim()
            : undefined;
        console.log("bearerToken")
        console.log(bearerToken)
        const userIdFromToken = bearerToken?.split("-")[0];
        const userId = userIdFromToken || cookies[SESSION_COOKIE];
        const user = agents.find((u) => u.id === userId);

        if (!user) {
            return HttpResponse.json(
                { message: "Unauthenticated" },
                { status: 401 }
            );
        }

        return HttpResponse.json({
            user: toAuthUser(user),
            message: "Data fetched successfully",
        });
    }),

    http.post(`${API_URL}/auth/logout`, () => {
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