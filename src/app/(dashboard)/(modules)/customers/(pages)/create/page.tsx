import CreateUpdateCustomerForm from "../../_components/CreateUpdateCustomerForm";
import AccessDenied from "@/components/shared/AccessDenied";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

export default async function CreateCustomerPage() {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageCustomers = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageCustomers
    );

    if (!canManageCustomers) {
        return <AccessDenied backHref="/customers" backLabel="Back to Customers" />;
    }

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