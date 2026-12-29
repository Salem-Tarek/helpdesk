import Link from "next/link";

type AccessDeniedProps = {
    message?: string;
    backHref?: string;
    backLabel?: string;
};

export default function AccessDenied({
    message = "You do not have access to get this info.",
    backHref = '/dashboard',
    backLabel = "Back to Dashboard",
}: AccessDeniedProps) {
    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
            <h2 className="text-2xl font-bold">
                Access Denied
            </h2>

            <p className="text-muted-foreground">
                {message}
            </p>

            {backHref && (
                <Link
                    href={backHref}
                    className="text-primary hover:underline"
                >
                    {backLabel}
                </Link>
            )}
        </div>
    );
}
