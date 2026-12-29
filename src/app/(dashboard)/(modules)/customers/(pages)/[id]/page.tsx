import Link from "next/link";
import { ArrowLeft, Building2, Mail, Phone } from "lucide-react";
import { getCustomer } from "../../_services/customers.service";
import { notFound } from "next/navigation";
import CustomerActions from "../../_components/CustomerActions";
import { Badge } from "@/components/ui/badge";
import AccessDenied from "@/components/shared/AccessDenied";
import { FetchError } from "@/lib/fetcher";

type CustomerDetailsProps = {
    params: Promise<{
        id: string;
    }>;
};

const statusStyles: Record<string, string> = {
    active: "bg-green-100 text-green-700",
    inactive: "bg-slate-100 text-slate-600",
};

export default async function CustomerDetails({ params }: CustomerDetailsProps) {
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
            {/* Header */}
            <div>
                <Link
                    href="/customers"
                    className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                >
                    <ArrowLeft size={16} />
                    Back to Customers
                </Link>
                <div className="flex justify-end items-center gap-2 mb-4">
                    <CustomerActions customer={{ id: customer.id, name: customer.name }} />
                </div>
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold">{customer.name}</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Customer #{customer.id}
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className={`${statusStyles[customer.status]} capitalize`} >
                            {customer.status}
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
                            <p className="font-medium">{customer.email}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Phone size={18} className="mt-0.5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Phone</p>
                            <p className="font-medium">{customer.phone || "—"}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Building2 size={18} className="mt-0.5 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Company</p>
                            <p className="font-medium">{customer.company || "—"}</p>
                        </div>
                    </div>
                </div>

                {/* Account Information */}
                <div className="space-y-4 rounded-xl border bg-white p-6">
                    <h2 className="text-lg font-semibold">Account Information</h2>

                    <div>
                        <p className="text-xs text-muted-foreground">Status</p>
                        <Badge variant="outline" className={`${statusStyles[customer.status]} capitalize`} >
                            {customer.status}
                        </Badge>
                    </div>

                    <div>
                        <p className="text-xs text-muted-foreground">Created At</p>
                        <p className="font-medium">
                            {new Date(customer.created_at).toLocaleDateString()}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}