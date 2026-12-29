export class FetchError extends Error {
    constructor(
        message: string,
        public status: number,
        public statusText: string,
        public data?: unknown
    ) {
        super(message);
        this.name = "FetchError";
    }
}

export interface FetcherOptions extends RequestInit {
    params?: Record<string, string | number | boolean | undefined>;
}

export async function fetcher<T>(
    urlOrEndpoint: string,
    options?: FetcherOptions
): Promise<T> {
    const { params, headers, ...restOptions } = options || {};

    // Support absolute URLs, Next.js local /api/* routes, and external API endpoints
    let url = urlOrEndpoint;
    const isLocalApiRoute = url.startsWith("/api/");
    if (!url.startsWith("http://") && !url.startsWith("https://") && !isLocalApiRoute) {
        const baseUrl = process.env.API_URL || "https://helpdesk-api.local";
        url = `${baseUrl.replace(/\/$/, "")}/${urlOrEndpoint.replace(/^\//, "")}`;
    }

    // Append query params if provided
    if (params) {
        const parsedUrl = isLocalApiRoute || url.startsWith("/")
            ? new URL(url, "http://localhost")
            : new URL(url);
        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined) {
                parsedUrl.searchParams.set(key, String(value));
            }
        });
        url = isLocalApiRoute || url.startsWith("/")
            ? `${parsedUrl.pathname}${parsedUrl.search}`
            : parsedUrl.toString();
    }

    const authHeaders: Record<string, string> = {};
    if (typeof window === "undefined") {
        try {
            const { cookies } = await import("next/headers");
            const cookieStore = await cookies();
            const token = cookieStore.get("session")?.value;
            if (token) {
                authHeaders["Authorization"] = `Bearer ${token}`;
            }
        } catch {
            // Ignore when called outside a Next.js request context
        }
    } else {
        try {
            const rawUser = window.sessionStorage.getItem("helpdesk_user");
            if (rawUser) {
                const parsed = JSON.parse(rawUser) as { id?: string; role?: string };
                if (parsed.id) authHeaders["x-user-id"] = String(parsed.id);
                if (parsed.role) authHeaders["x-user-role"] = String(parsed.role);
            }
        } catch {
            // Ignore storage access errors
        }
    }

    const requestHeaders: Record<string, string> = {
        "Content-Type": "application/json",
        ...authHeaders,
        ...(headers as Record<string, string> | undefined),
    };

    let response: Response;
    try {
        response = await fetch(url, {
            headers: requestHeaders,
            ...restOptions,
        });
    } catch (error) {
        // If MSW interceptor was detached or bypassed in development, fall back to MSW handlers directly
        if (
            process.env.NODE_ENV === "development" &&
            (url.includes("helpdesk-api.local") || url.includes("localhost"))
        ) {
            try {
                const { handleMockFallback } = await import("@/mocks/fallback");
                const fallbackResponse = await handleMockFallback(url, {
                    headers: requestHeaders,
                    ...restOptions,
                });

                if (fallbackResponse) {
                    response = fallbackResponse;
                } else {
                    let message = error instanceof Error ? error.message : "Network error";
                    if (error && typeof error === "object" && "cause" in error && error.cause) {
                        const cause = (error as { cause: { message?: string } | string }).cause;
                        const causeMsg = typeof cause === "object" && cause.message ? cause.message : String(cause);
                        message = `${message} (${causeMsg})`;
                    }
                    throw new Error(`Fetch failed for "${url}": ${message}`);
                }
            } catch (fallbackError) {
                if (fallbackError instanceof FetchError) {
                    throw fallbackError;
                }
                let message = error instanceof Error ? error.message : "Network error";
                if (error && typeof error === "object" && "cause" in error && error.cause) {
                    const cause = (error as { cause: { message?: string } | string }).cause;
                    const causeMsg = typeof cause === "object" && cause.message ? cause.message : String(cause);
                    message = `${message} (${causeMsg})`;
                }
                throw new Error(`Fetch failed for "${url}": ${message}`);
            }
        } else {
            let message = error instanceof Error ? error.message : "Network error";
            if (error && typeof error === "object" && "cause" in error && error.cause) {
                const cause = (error as { cause: { message?: string } | string }).cause;
                const causeMsg = typeof cause === "object" && cause.message ? cause.message : String(cause);
                message = `${message} (${causeMsg})`;
            }
            throw new Error(`Fetch failed for "${url}": ${message}`);
        }
    }

    if (!response.ok) {
        let errorData: unknown;
        try {
            errorData = await response.json();
        } catch {
            errorData = await response.text().catch(() => null);
        }

        const message =
            typeof errorData === "object" && errorData && "message" in errorData
                ? String((errorData as { message: unknown }).message)
                : `HTTP ${response.status} ${response.statusText}`;

        throw new FetchError(message, response.status, response.statusText, errorData);
    }

    if (response.status === 204) {
        return null as T;
    }

    return response.json();
}
