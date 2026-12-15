import CreateUpdateAgentForm from "../../../_components/CreateUpdateAgentForm";
import { getAgent } from "../../../_services/agents.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type AgentEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function AgentEdit({ params }: AgentEditProps) {
    const { id } = await params;
    const agentResponse = await getAgent(id);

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