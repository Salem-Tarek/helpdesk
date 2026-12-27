import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
    const token = request.cookies.get("session")?.value;

    const isAuthenticated = Boolean(token);

    const isLoginPage = request.nextUrl.pathname === "/login";

    if (isAuthenticated && isLoginPage) {
        return NextResponse.redirect(
            new URL("/tickets", request.url)
        );
    }

    if (!isAuthenticated && !isLoginPage) {
        return NextResponse.redirect(
            new URL("/login", request.url)
        );
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/login", "/tickets/:path*", "/customers/:path*", "/agents/:path*", "/teams/:path*"],
};