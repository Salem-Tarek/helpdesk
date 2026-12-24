import CreateUpdateAgentForm from "../../_components/CreateUpdateAgentForm";

export default function CreateAgentPage() {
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