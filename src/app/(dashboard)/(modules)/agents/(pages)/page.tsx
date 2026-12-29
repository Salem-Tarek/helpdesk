
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getAgentsStats } from "../_services/agents.service";
import AgentsStats from "../_components/AgentStats";
import AgentsTable from "../_components/AgentsTable";
import { agentsQuery } from "../_queries/index"
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";

export default async function AgentsPage({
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
    const role =
        typeof resolvedSearchParams.role === "string" && resolvedSearchParams.role !== "all"
            ? (resolvedSearchParams.role as any)
            : undefined;

    const params = {
        page,
        limit,
        ...(search ? { search } : {}),
        ...(status ? { status } : {}),
        ...(role ? { role } : {}),
    };

    let stats;
    try {
        stats = await getAgentsStats();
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
        agentsQuery(params)
    );

    const hydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={hydratedState}>
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                        Agents
                    </h1>

                    <p className="mt-1 text-sm text-[#64748B]">
                        Manage your agents and admins.
                    </p>
                </div>

                {/* Statistics */}
                <AgentsStats stats={stats} />

                {/* Tickets Table */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold text-[#0F172A]">
                            All Agents
                        </h2>

                        <p className="text-sm text-[#64748B]">
                            View and manage your agents.
                        </p>
                    </div>

                    <AgentsTable />
                </section>
            </div>
        </HydrationBoundary>
    );
}
