import { ApiResponse, SingleItemApiResponse, ListQueryParams } from "@/types/index";

// ========================
// Customer Entity
// ========================

export type CustomerStatus = "active" | "inactive";


export type Customer = {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    status: CustomerStatus;
    created_at: string;
};

// ========================
// Filters
// ========================

export type CustomerStatusFilter = CustomerStatus | "all";


export type CustomersQueryParams = ListQueryParams & {
    search?: string,
    status?: CustomerStatusFilter,
    access?: boolean,
}

// ========================
// Statistics
// ========================

export type CustomersStats = {
    all: number;
    active: number;
    inactive: number;
};

// ========================
// Payloads
// ========================

export type CreateCustomerPayload = {
    name: string;
    email: string;
    phone: string;
    company: string;
    status: CustomerStatus;
    created_at: string;
};

export type UpdateCustomerPayload = Partial<CreateCustomerPayload>;

export type UpdateCustomerServiceParam = { id: number | string, payload: UpdateCustomerPayload }

// ========================
// API Responses
// ========================

export type CustomersResponse = ApiResponse<Customer>;

export type CustomerResponse = SingleItemApiResponse<Customer>;

export type CustomerMutationResponse = SingleItemApiResponse<Customer> & {
    message: string;
};

// ========================
// Form Types
// ========================

export type CustomerFormValues = CreateCustomerPayload;

export type CreateUpdateCustomerFormProps = {
    defaultValues?: Partial<CustomerFormValues>;
    isEdit?: boolean;
    id?: string;
};


export type CustomerColumnsProps = {
    onDelete: (customer: Customer) => void;
    canManageActions?: boolean;
};