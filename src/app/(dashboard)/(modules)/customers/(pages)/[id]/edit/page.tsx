import CreateUpdateCustomerForm from "../../../_components/CreateUpdateCustomerForm";
import { getCustomer } from "../../../_services/customers.service";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type CustomerEditProps = {
    params: Promise<{
        id: string;
    }>;
};

export default async function CustomerEdit({ params }: CustomerEditProps) {
    const { id } = await params;
    const customerResponse = await getCustomer(id);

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