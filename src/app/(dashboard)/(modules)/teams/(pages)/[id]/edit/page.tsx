import CreateUpdateTeamForm from "../../../_components/CreateUpdateTeamForm";
import { getTeam } from "../../../_services/teams.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

type TeamEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function TeamEdit({ params }: TeamEditProps) {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageTeams = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageTeams
    );

    if (!canManageTeams) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

    const { id } = await params;
    let teamResponse;
    try {
        teamResponse = await getTeam(id);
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

    if (!teamResponse) {
        notFound();
    }
    const team = teamResponse.data;
    const agentIds = team.agents.map((agent) => agent?.id).filter(id => !!id);
    const teamData = {
        ...team,
        agents: agentIds
    }

    return (
        <div className="space-y-6">
            <Link
                href="/teams"
                className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft size={16} />
                Back to Teams
            </Link>
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Edit Team #{id}
                </h1>
            </div>

            <CreateUpdateTeamForm id={id} isEdit={true} defaultValues={teamData} />
        </div>
    )
}