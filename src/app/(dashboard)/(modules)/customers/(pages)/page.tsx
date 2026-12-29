
import { QueryClient, dehydrate, HydrationBoundary } from '@tanstack/react-query'
import { getCustomersStats } from "../_services/customers.service";
import CustomersStats from "../_components/CustomersStats";
import CustomersTable from "../_components/CustomersTable";
import { customersQuery } from "../_queries/index"
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";

export default async function CustomersPage({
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

    let stats;
    try {
        stats = await getCustomersStats();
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
        customersQuery(params)
    );

    const hydratedState = dehydrate(queryClient);

    return (
        <HydrationBoundary state={hydratedState}>
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                        Customers
                    </h1>

                    <p className="mt-1 text-sm text-[#64748B]">
                        Manage your customers.
                    </p>
                </div>

                {/* Statistics */}
                <CustomersStats stats={stats} />

                {/* Tickets Table */}
                <section className="space-y-4">
                    <div>
                        <h2 className="text-lg font-semibold text-[#0F172A]">
                            All Customers
                        </h2>

                        <p className="text-sm text-[#64748B]">
                            View and manage your customers.
                        </p>
                    </div>

                    <CustomersTable />
                </section>
            </div>
        </HydrationBoundary>
    );
}
