import { handlers } from "./handlers";

/**
 * Generic mock fallback executor.
 * When MSW's network interceptor is bypassed or detached during Next.js dev reloads,
 * this function dispatches the request directly against the registered MSW handlers
 * without hardcoding any specific endpoints.
 */
export async function handleMockFallback(
    url: string,
    options?: RequestInit
): Promise<Response | null> {
    const request = new Request(url, options);
    const requestId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());

    for (const handler of handlers) {
        const result = await handler.run({ request, requestId });
        if (result?.response) {
            return result.response;
        }
    }

    return null;
}
