
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getTicketsStats } from "../_services/tickets.service";
import TicketsStats from "../_components/TicketsStats";
import TicketsTable from "../_components/TicketsTable";
import { ticketsQuery } from "../_queries/index"

export default async function TicketsPage({
    searchParams,
}: {
    searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedSearchParams = searchParams ? await searchParams : {};
    const page = Math.max(1, Number(resolvedSearchParams.page) || 1);
    const limit = Math.max(10, Number(resolvedSearchParams.limit) || 10);
    const search =
        typeof resolvedSearchParams.search === "string" && resolvedSearchParams.search.trim()
            ? resolvedSearchParams.search.trim()
            : undefined;
    const status =
        typeof resolvedSearchParams.status === "string" && resolvedSearchParams.status !== "all"
            ? (resolvedSearchParams.status as any)
            : undefined;
    const priority =
        typeof resolvedSearchParams.priority === "string" && resolvedSearchParams.priority !== "all"
            ? (resolvedSearchParams.priority as any)
            : undefined;

    const params = {
        page,
        limit,
        ...(search ? { search } : {}),
        ...(status ? { status } : {}),
        ...(priority ? { priority } : {}),
    };

    const stats = await getTicketsStats();
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
            },
        },
    });

    console.log("[SERVER PAGE] Prefetch starting");

    await queryClient.prefetchQuery(
        ticketsQuery(params)
    );

    console.log("[SERVER PAGE] Prefetch completed");

    const hydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={hydratedState}>
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                        Tickets
                    </h1>

                    <p className="mt-1 text-sm text-[#64748B]">
                        Manage and track all customer support tickets.
                    </p>
                </div>

                {/* Statistics */}
                <TicketsStats stats={stats} />

                {/* Tickets Table */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold text-[#0F172A]">
                            All Tickets
                        </h2>

                        <p className="text-sm text-[#64748B]">
                            View and manage your customer support tickets.
                        </p>
                    </div>

                    <TicketsTable />
                </section>
            </div>
        </HydrationBoundary>
    );
}
