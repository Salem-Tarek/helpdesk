import Link from "next/link";

export default function NotFound() {
    return (
        <div className="flex min-h-[50vh] text-center flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold">
                Agent Not Found
            </h2>

            <p className="text-muted-foreground">
                This agent doesn't exist or may have been deleted.
            </p>

            <Link
                href="/agents"
                className="text-primary hover:underline"
            >
                Back to Agents
            </Link>
        </div>
    );
}