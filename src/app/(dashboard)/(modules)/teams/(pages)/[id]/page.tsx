import Link from "next/link";
import { ArrowLeft, FileText, Tag, User, Users } from "lucide-react";
import { getTeam } from "../../_services/teams.service";
import { notFound } from "next/navigation";
import TeamActions from "../../_components/TeamActions";
import { Badge } from "@/components/ui/badge";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
import { useMemo } from 'react'

type TeamDetailsProps = {
    params: Promise<{
        id: string;
    }>;
};

const statusStyles: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-slate-100 text-slate-600",
};

export default async function TeamDetails({ params }: TeamDetailsProps) {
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

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <Link
                    href="/teams"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft size={16} />
                    Back to Teams
                </Link>
                <div className="flex justify-end items-center gap-2 mb-4">
                    <TeamActions team={{ id: team.id, name: team.name }} />
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">{team.name}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Team #{team.id}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="capitalize">
                            {team.category}
                        </Badge>
                        <Badge variant="outline" className={`${statusStyles[team.status]} capitalize`}>
                            {team.status}
                        </Badge>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    {/* Team Details */}
                    <div className="space-y-5 rounded-xl border bg-white p-6">
                        <h2 className="text-lg font-semibold">Team Details</h2>

                        <div className="flex items-start gap-3">
                            <FileText size={18} className="mt-0.5 text-muted-foreground" />
                            <div>
                                <p className="text-xs text-muted-foreground">Description</p>
                                <p className="font-medium">{team.description || "—"}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <Tag size={18} className="mt-0.5 text-muted-foreground" />
                            <div>
                                <p className="text-xs text-muted-foreground">Category</p>
                                <p className="font-medium capitalize">{team.category}</p>
                            </div>
                        </div>
                    </div>

                    {/* Agents */}
                    <div className="space-y-4 rounded-xl border bg-white p-6">
                        <div className="flex items-center gap-2">
                            <Users size={18} className="text-muted-foreground" />
                            <h2 className="text-lg font-semibold">
                                Agents ({team.agents.length})
                            </h2>
                        </div>

                        {team.agents.length > 0 ? (
                            <ul className="divide-y">
                                {team.agents.map((agent) => (
                                    <li key={agent.id}>
                                        <Link
                                            href={`/agents/${agent.id}`}
                                            className="flex items-center gap-3 py-3 font-medium hover:underline"
                                        >
                                            <User size={16} className="text-muted-foreground" />
                                            {agent.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-muted-foreground">
                                No agents in this team yet.
                            </p>
                        )}
                    </div>
                </div>

                {/* Team Information */}
                <div className="h-fit space-y-4 rounded-xl border bg-white p-6">
                    <h2 className="text-lg font-semibold">Team Information</h2>

                    <div>
                        <p className="text-xs text-muted-foreground">Status</p>
                        <Badge variant="outline" className={`${statusStyles[team.status]} capitalize`}>
                            {team.status}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">Created At</p>
                        <p className="font-medium">
                            {new Date(team.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}