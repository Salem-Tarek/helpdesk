
import { getTickets, getTicketsStats } from "../_services/tickets.service";
import TicketsStats from "../_components/TicketsStats";
import TicketsTable from "../_components/TicketsTable";

export default async function TicketsPage() {
    const [ticketsResponse, stats] = await Promise.all([
        getTickets(),
        getTicketsStats(),
    ]);

    return (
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

                <TicketsTable tickets={ticketsResponse.data} pagination={ticketsResponse.pagination} />
            </section>
        </div>
    );
}
