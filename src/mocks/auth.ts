import { HttpResponse } from "msw";
import { agents } from "@/app/(dashboard)/(modules)/agents/_mock/data";
import { permissions } from "@/config/constants/index";

type Role = keyof typeof permissions;
type PermissionKey = keyof (typeof permissions)[Role];

export function resolveRequestUser(request: Request) {
    const authHeader = request.headers.get("Authorization");
    const bearerToken = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : undefined;
    const tokenUserId = bearerToken?.split("-")[0];
    const headerUserId = request.headers.get("x-user-id")?.trim();

    const userId = tokenUserId || headerUserId;
    if (userId) {
        return agents.find((agent) => String(agent.id) === String(userId)) ?? null;
    }

    const headerRole = request.headers.get("x-user-role")?.trim();
    if (headerRole === "admin" || headerRole === "agent") {
        return { id: "", role: headerRole };
    }

    return null;
}

export function requireModuleViewAccess(
    request: Request,
    permission: PermissionKey
) {
    const user = resolveRequestUser(request);
    if (!user) return null;

    const role = user.role as Role | undefined;
    if (role && role in permissions && !permissions[role][permission]) {
        return HttpResponse.json(
            { message: "You do not have access to get this info." },
            { status: 403 }
        );
    }

    return null;
}

export const requireModuleAccess = requireModuleViewAccess;
