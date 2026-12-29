import { ApiResponse, SingleItemApiResponse, ListQueryParams } from "@/types/index";

// ========================
// Ticket Entity
// ========================

export type TicketStatus = "open" | "in_progress" | "closed";

export type TicketPriority = "low" | "medium" | "high";
export type TicketCategory = 'technical' | 'billing' | 'general' | 'feedback';

export type Ticket = {
    id: string;
    subject: string;
    description: string;
    status: TicketStatus;
    priority: TicketPriority;
    category: TicketCategory;
    customer: {
        id: string;
        name: string;
        email: string;
    };
    team?: {
        id: string;
        name: string;
    } | null;
    agent?: {
        id: string;
        name: string;
    } | null;
    created_at: string;
};

// ========================
// Filters
// ========================

export type TicketStatusFilter = TicketStatus | "all";

export type TicketPriorityFilter = TicketPriority | "all";

export type TicketCategoryFilter = TicketCategory | "all";

export type TicketsQueryParams = ListQueryParams & {
    search?: string,
    status?: TicketStatusFilter,
    priority?: TicketPriorityFilter,
    category?: TicketCategoryFilter;
}

// ========================
// Statistics
// ========================

export type TicketsStats = {
    total: number;
    open: number;
    in_progress: number;
    closed: number;
};

// ========================
// Payloads
// ========================

export type CreateTicketPayload = {
    subject: string;
    description: string;
    customerId: string;
    priority: TicketPriority;
    category: TicketCategory;
    status?: TicketStatus;
    teamId?: string | null;
    agentId?: string | null;
};

export type UpdateTicketPayload = Partial<CreateTicketPayload>;

export type UpdateTicketServiceParam = {
    id: number | string,
    payload: UpdateTicketPayload
}

// ========================
// API Responses
// ========================

export type TicketsResponse = ApiResponse<Ticket>;

export type TicketResponse = SingleItemApiResponse<Ticket>;

export type TicketMutationResponse = SingleItemApiResponse<Ticket> & {
    message: string;
};

// ========================
// Form Types
// ========================

export type TicketFormValues = CreateTicketPayload;

export type CreateUpdateTicketFormProps = {
    defaultValues?: Partial<TicketFormValues>;
    isEdit?: boolean;
    id?: string;
};


export type TicketColumnsProps = {
    onDelete: (ticket: Ticket) => void;
    canManageActions?: boolean;
};