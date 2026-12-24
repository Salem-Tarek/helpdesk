import CreateUpdateTeamForm from "../../_components/CreateUpdateTeamForm";

export default function CreateTeamPage() {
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