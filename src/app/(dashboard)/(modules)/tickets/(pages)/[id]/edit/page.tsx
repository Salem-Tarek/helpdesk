import CreateUpdateTicketForm from "../../../_components/CreateUpdateTicketForm";
import { getTicket } from "../../../_services/tickets.service";
import { notFound } from "next/navigation";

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

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Edit Ticket #{id} - {ticket.subject}
                </h1>
            </div>

            <CreateUpdateTicketForm isEdit={true} defaultValues={ticket} />
        </div>
    )
}