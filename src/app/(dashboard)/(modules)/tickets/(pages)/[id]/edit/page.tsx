import CreateUpdateTicketForm from "../../../_components/CreateUpdateTicketForm";
import { getTicket } from "../../../_services/tickets.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type TicketEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function TicketEdit({ params }: TicketEditProps) {
    const { id } = await params;
    const ticketResponse = await getTicket(id);

    if (!ticketResponse) {
        notFound();
    }
    const ticket = ticketResponse.data;
    const ticketData = {
        ...ticket,
        customerId: ticket.customer?.id,
        teamId: ticket.team?.id ?? undefined,
        agentId: ticket.agent?.id ?? undefined,
    }

    return (
        <div className="space-y-6">
            <Link
                href="/tickets"
                className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft size={16} />
                Back to Tickets
            </Link>
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Edit Ticket #{id}
                </h1>
            </div>

            <CreateUpdateTicketForm id={id} isEdit={true} defaultValues={ticketData} />
        </div>
    )
}