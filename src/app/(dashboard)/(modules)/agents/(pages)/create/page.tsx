import CreateUpdateAgentForm from "../../_components/CreateUpdateAgentForm";
import AccessDenied from "@/components/shared/AccessDenied";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

export default async function CreateAgentPage() {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageAgents = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageAgents
    );

    if (!canManageAgents) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Create Agent
                </h1>
                <p className="text-sm text-muted-foreground">
                    Create a new agent.
                </p>
            </div>

            <CreateUpdateAgentForm defaultValues={{ status: 'active' }} />
        </div>
    );
}