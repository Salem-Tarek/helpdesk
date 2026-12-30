import CreateUpdateTicketForm from "../../../_components/CreateUpdateTicketForm";
import { getTicket } from "../../../_services/tickets.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

type TicketEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function TicketEdit({ params }: TicketEditProps) {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageTickets = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageTickets
    );

    if (!canManageTickets) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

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