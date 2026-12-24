import CreateUpdateTicketForm from "../../_components/CreateUpdateTicketForm";

export default function CreateTicketPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Create Ticket
                </h1>
                <p className="text-sm text-muted-foreground">
                    Create a new support ticket for a customer.
                </p>
            </div>

            <CreateUpdateTicketForm defaultValues={{ status: 'open' }} />
        </div>
    );
}