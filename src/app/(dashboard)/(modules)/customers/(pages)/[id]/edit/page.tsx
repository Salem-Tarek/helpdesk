import CreateUpdateCustomerForm from "../../../_components/CreateUpdateCustomerForm";
import { getCustomer } from "../../../_services/customers.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";
import { permissions } from "@/config/constants/index";
import { getCurrentUser } from "@/app/(auth)/_services/auth.service";

type Role = keyof typeof permissions;

type CustomerEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function CustomerEdit({ params }: CustomerEditProps) {
    const userData = await getCurrentUser();
    const currentRole = userData?.user?.role as Role | undefined;
    const canManageCustomers = Boolean(
        currentRole && currentRole in permissions && permissions[currentRole].canManageCustomers
    );

    if (!canManageCustomers) {
        return <AccessDenied backHref="/customers" backLabel="Back to Customers" />;
    }

    const { id } = await params;
    let customerResponse;
    try {
        customerResponse = await getCustomer(id);
    } catch (error) {
        if (error instanceof FetchError && error.status === 403) {
            return (
                <AccessDenied
                    message={error.message}
                    backHref="/customers"
                    backLabel="Back to Customers"
                />
            );
        }
        throw error;
    }

    if (!customerResponse) {
        notFound();
    }
    const customer = customerResponse.data;

    return (
        <div className="space-y-6">
            <Link
                href="/customers"
                className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
                <ArrowLeft size={16} />
                Back to Customers
            </Link>
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Edit Customer #{id}
                </h1>
            </div>

            <CreateUpdateCustomerForm id={id} isEdit={true} defaultValues={customer} />
        </div>
    )
}