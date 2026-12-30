import CreateUpdateTeamForm from "../../_components/CreateUpdateTeamForm";
import AccessDenied from "@/components/shared/AccessDenied";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

export default async function CreateTeamPage() {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageTeams = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageTeams
    );

    if (!canManageTeams) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Create Team
                </h1>
                <p className="text-sm text-muted-foreground">
                    Create a new customer.
                </p>
            </div>

            <CreateUpdateTeamForm defaultValues={{ status: 'active' }} />
        </div>
    );
}