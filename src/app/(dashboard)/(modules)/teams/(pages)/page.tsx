import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getTeamsStats } from "../_services/teams.service";
import TeamsStats from "../_components/TeamsStats";
import TeamsTable from "../_components/TeamsTable";
import { teamsQuery } from "../_queries/index"
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";

export default async function TeamsPage({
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
    const category =
        typeof resolvedSearchParams.category === "string" && resolvedSearchParams.category !== "all"
            ? (resolvedSearchParams.category as any)
            : undefined;

    const params = {
        page,
        limit,
        ...(search ? { search } : {}),
        ...(status ? { status } : {}),
        ...(category ? { category } : {}),
    };

    let stats;
    try {
        stats = await getTeamsStats();
    } catch (error) {
        if (error instanceof FetchError && error.status === 403) {
            return <AccessDenied message={error.message} />;
        }
        throw error;
    }
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                // TODO: check after integrating with Supabase
                refetchOnWindowFocus: true
            },
        },
    });

    await queryClient.prefetchQuery(
        teamsQuery(params)
    );

    const hydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={hydratedState}>
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                        Teams
                    </h1>

                    <p className="mt-1 text-sm text-[#64748B]">
                        Manage your teams and admins.
                    </p>
                </div>

                {/* Statistics */}
                <TeamsStats stats={stats} />

                {/* Tickets Table */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold text-[#0F172A]">
                            All Teams
                        </h2>

                        <p className="text-sm text-[#64748B]">
                            View and manage your teams.
                        </p>
                    </div>

                    <TeamsTable />
                </section>
            </div>
        </HydrationBoundary>
    );
}
