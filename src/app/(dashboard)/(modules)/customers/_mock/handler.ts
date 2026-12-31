import { http, HttpResponse } from "msw";
import { customers } from "./data";
import { requireModuleViewAccess, requireModuleAccess } from "@/mocks/auth";
import type {
    CreateCustomerPayload,
    UpdateCustomerPayload,
    Customer,
} from "../_types/index";

export const handlers = [
    // Stats: must stay above "*/customers/:id" so "stats" isn't treated as an id
    http.get("*/customers/stats", ({ request }) => {
        const denied = requireModuleViewAccess(request, "canViewCustomers");
        if (denied) return denied;

        const all = customers.length;

        const active = customers.filter(
            (customer) => customer.status === "active"
        ).length;

        const inactive = customers.filter(
            (customer) => customer.status === "inactive"
        ).length;

        return HttpResponse.json({
            all,
            active,
            inactive,
        });
    }),

    http.get("*/customer/:id", ({ request, params }) => {
        const denied = requireModuleViewAccess(request, "canViewCustomers");
        if (denied) return denied;

        const { id } = params;

        const customer = customers.find((c) => String(c.id) === String(id));

        if (!customer) {
            return HttpResponse.json(
                { message: `Customer with id "${id}" not found` },
                { status: 404 }
            );
        }

        return HttpResponse.json({ data: customer });
    }),

    http.get("*/customers", ({ request }) => {
        const url = new URL(request.url);
        const access = url.searchParams.get("access")

        const denied = requireModuleViewAccess(request, "canViewCustomers");
        if (denied && !access) return denied;


        const rawLimit = url.searchParams.get("limit");
        const isAll = rawLimit?.trim().toLowerCase() === "all";

        const hasPagination =
            url.searchParams.has("page") || url.searchParams.has("limit");
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = isAll ? "all" : Math.max(1, Number(rawLimit) || 10);

        const search = url.searchParams.get("search")?.trim().toLowerCase();
        const status = url.searchParams.get("status"); // "all" | "active" | "inactive"

        let filteredCustomers = [...customers];

        if (search) {
            filteredCustomers = filteredCustomers.filter(
                (customer) =>
                    customer.name.toLowerCase().includes(search) ||
                    customer.email.toLowerCase().includes(search) ||
                    customer.phone?.toLowerCase().includes(search) ||
                    customer.company?.toLowerCase().includes(search)
            );
        }

        if (status && status !== "all") {
            filteredCustomers = filteredCustomers.filter(
                (customer) => customer.status === status
            );
        }

        const total = filteredCustomers.length;

        if (isAll) {
            return HttpResponse.json({
                data: filteredCustomers.map(({ id, name }) => ({ id, name })),
                pagination: {
                    totalItems: total,
                    totalPages: 1,
                    page: 1,
                    limit,
                },
            });
        }

        const effectiveLimit = limit as number;
        const totalPages = Math.max(1, Math.ceil(total / effectiveLimit));

        const start = (page - 1) * effectiveLimit;
        const data = hasPagination
            ? filteredCustomers.slice(start, start + effectiveLimit)
            : filteredCustomers;

        return HttpResponse.json({
            data,
            pagination: {
                totalItems: total,
                totalPages,
                page,
                limit,
            },
        });
    }),

    http.post("*/customers", async ({ request }) => {
        const body = (await request.json()) as CreateCustomerPayload;

        const newCustomer: Customer = {
            id: String(Date.now()),
            name: body.name,
            email: body.email,
            phone: body.phone,
            company: body.company,
            status: body.status ?? "active",
            created_at: new Date().toISOString(),
        };

        customers.unshift(newCustomer);

        return HttpResponse.json(
            { data: newCustomer, message: "Customer created successfully" },
            { status: 201 }
        );
    }),

    http.patch("*/customers/:id", async ({ request, params }) => {
        const body = (await request.json()) as UpdateCustomerPayload;
        const { id } = params;

        const customerIndex = customers.findIndex(
            (customer) => String(customer.id) === String(id)
        );

        if (customerIndex === -1) {
            return HttpResponse.json(
                { message: "Customer not found" },
                { status: 404 }
            );
        }

        const existingCustomer = customers[customerIndex];

        const updatedCustomer: Customer = {
            ...existingCustomer,
            ...body,
        };

        customers[customerIndex] = updatedCustomer;

        return HttpResponse.json(
            { data: updatedCustomer, message: "Customer updated successfully" },
            { status: 200 }
        );
    }),

    http.delete("*/customers/:id", async ({ request, params }) => {
        const denied = requireModuleAccess(request, "canManageTickets");
        if (denied) return denied;

        const { id } = params;

        const customerIndex = customers.findIndex(
            (customer) => String(customer.id) === String(id)
        );

        if (customerIndex === -1) {
            return HttpResponse.json(
                { message: "Customer not found" },
                { status: 404 }
            );
        }

        customers.splice(customerIndex, 1);

        return HttpResponse.json(
            { message: "Customer deleted successfully" },
            { status: 200 }
        );
    }),
];