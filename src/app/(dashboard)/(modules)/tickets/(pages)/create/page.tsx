import CreateUpdateTicketForm from "../../_components/CreateUpdateTicketForm";
import AccessDenied from "@/components/shared/AccessDenied";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

export default async function CreateTicketPage() {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageTickets = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageTickets
    );

    if (!canManageTickets) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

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