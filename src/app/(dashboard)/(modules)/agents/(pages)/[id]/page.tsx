import Link from "next/link";
import { ArrowLeft, Mail, Phone, ShieldCheck } from "lucide-react";
import { getAgent } from "../../_services/agents.service";
import { notFound } from "next/navigation";
import AgentActions from "../../_components/AgentActions";
import { Badge } from "@/components/ui/badge";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type AgentDetailsProps = {
    params: Promise<{
        id: string;
    }>;
};

const statusStyles: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-slate-100 text-slate-600",
};

const roleStyles: Record<string, string> = {
    admin: "bg-purple-100 text-purple-700",
    agent: "bg-blue-100 text-blue-700",
};

const fallbackRoleStyle = "bg-slate-100 text-slate-600";

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("");
}

export default async function AgentDetails({ params }: AgentDetailsProps) {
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

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <Link
                    href="/agents"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft size={16} />
                    Back to Agent
                </Link>
                <div className="flex justify-end items-center gap-2 mb-4">
                    <AgentActions agent={{ id: agent.id, name: agent.name }} />
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                        {/* <Avatar className="h-16 w-16">
                            <AvatarImage src={agent.avatar} alt={agent.name} />
                            <AvatarFallback className="text-lg font-semibold">
                                {getInitials(agent.name)}
                            </AvatarFallback>
                        </Avatar> */}
                        <div>
                            <h1 className="text-2xl font-bold">{agent.name}</h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Agent #{agent.id}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Badge
                            variant="outline"
                            className={`${roleStyles[agent.role] ?? fallbackRoleStyle} capitalize`}
                        >
                            {agent.role}
                        </Badge>
                        <Badge
                            variant="outline"
                            className={`${statusStyles[agent.status] ?? ""} capitalize`}
                        >
                            {agent.status}
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid gap-6 lg:grid-cols-3">
                {/* Contact Details */}
                <div className="space-y-5 rounded-xl border bg-white p-6 lg:col-span-2">
                    <h2 className="text-lg font-semibold">Contact Details</h2>

                    <div className="flex items-start gap-3">
                        <Mail size={18} className="mt-0.5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Email</p>
                            <p className="font-medium">{agent.email}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Phone size={18} className="mt-0.5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Phone</p>
                            <p className="font-medium">{agent.phone || "—"}</p>
                        </div>
                    </div>
                </div>

                {/* Account Information */}
                <div className="space-y-4 rounded-xl border bg-white p-6">
                    <h2 className="text-lg font-semibold">Account Information</h2>

                    <div>
                        <p className="mb-1 text-xs text-muted-foreground">Role</p>
                        <div className="flex items-center gap-2">
                            <ShieldCheck size={16} className="text-muted-foreground" />
                            <Badge
                                variant="outline"
                                className={`${roleStyles[agent.role] ?? fallbackRoleStyle} capitalize`}
                            >
                                {agent.role}
                            </Badge>
                        </div>
                    </div>

                    <div>
                        <p className="mb-1 text-xs text-muted-foreground">Status</p>
                        <Badge
                            variant="outline"
                            className={`${statusStyles[agent.status] ?? ""} capitalize`}
                        >
                            {agent.status}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">Created At</p>
                        <p className="font-medium">
                            {new Date(agent.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}