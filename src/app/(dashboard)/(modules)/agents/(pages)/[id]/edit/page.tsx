import CreateUpdateAgentForm from "../../../_components/CreateUpdateAgentForm";
import { getAgent } from "../../../_services/agents.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccessDenied from "@/components/shared/AccessDenied";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";
import { FetchError } from "@/lib/fetcher";

type Role = keyof typeof permissions;

type AgentEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AgentEdit({ params }: AgentEditProps) {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageAgents = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageAgents
    );

    if (!canManageAgents) {
        return <AccessDenied backHref="/dashboard" backLabel="Back to Dashboard" />;
    }

    const { id } = await params;
    let agentResponse;
    try {
        agentResponse = await getAgent(id);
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

    if (!agentResponse) {
        notFound();
    }
    const agent = agentResponse.data;
    const agentData = {
        ...agent,
        teamId: agent.team?.id ?? undefined,
    };

    return (
        <div className="space-y-6">
            <Link
                href="/agents"
                className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft size={16} />
                Back to Agents
            </Link>
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Edit Agent #{id}
                </h1>
            </div>

            <CreateUpdateAgentForm id={id} isEdit={true} defaultValues={agentData} />
        </div>
    )
}