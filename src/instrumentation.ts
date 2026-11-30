export async function register() {
    if (
        process.env.NODE_ENV === "development" &&
        process.env.NEXT_RUNTIME === "nodejs"
    ) {
        const { server } = await import("./mocks/server");

        server.listen({
            onUnhandledFrame: "bypass",
        });
        // console.log("[MSW] Mock server listening on Node.js runtime");
    }
}