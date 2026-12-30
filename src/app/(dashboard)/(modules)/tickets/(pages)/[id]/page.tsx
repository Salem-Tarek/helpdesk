import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTicket } from "../../_services/tickets.service";
import { notFound } from "next/navigation";
import TicketActions from "../../_components/TicketActions";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";

type TicketDetailsProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function TicketDetails({ params }: TicketDetailsProps) {
    const { id } = await params;
    let ticketResponse;
    try {
        ticketResponse = await getTicket(id);
    } catch (error) {
        if (error instanceof FetchError && error.status === 403) {
            return (
                <AccessDenied
                    message={error.message}
                    backHref="/dashboard"
                    backLabel="Back to Dashboard"
                />
            );
        }
        throw error;
    }

    if (!ticketResponse) {
        notFound();
    }
    const ticket = ticketResponse.data;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <Link
                    href="/tickets"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft size={16} />
                    Back to Tickets
                </Link>
                <div className="flex justify-end items-center gap-2 mb-4">
                    <TicketActions ticket={{ id: ticket.id, subject: ticket.subject }} />
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">{ticket.subject}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Ticket #{ticket.id}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700">
                            {ticket.status.replace("_", " ")}
                        </span>

                        <span className="rounded-full bg-orange-100 px-3 py-1 text-sm text-orange-700">
                            {ticket.priority}
                        </span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Ticket Description */}
                <div className="space-y-4 rounded-xl border bg-white p-6 lg:col-span-2">
                    <h2 className="text-lg font-semibold">
                        Description
                    </h2>

                    <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                        {ticket.description}
                    </p>
                </div>

                {/* Customer Information */}
                <div className="space-y-4 rounded-xl border bg-white p-6">
                    <h2 className="text-lg font-semibold">
                        Customer Information
                    </h2>

                    <div>
                        <p className="text-xs text-muted-foreground">
                            Name
                        </p>
                        <p className="font-medium">
                            {ticket.customer.name}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                            Email
                        </p>
                        <p className="font-medium">
                            {ticket.customer.email}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">
                            Created At
                        </p>
                        <p className="font-medium">
                            {new Date(ticket.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}