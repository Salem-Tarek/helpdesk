import CreateUpdateCustomerForm from "../../_components/CreateUpdateCustomerForm";

export default function CreateCustomerPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Create Customer
                </h1>
                <p className="text-sm text-muted-foreground">
                    Create a new customer.
                </p>
            </div>

            <CreateUpdateCustomerForm defaultValues={{ status: 'active' }} />
        </div>
    );
}