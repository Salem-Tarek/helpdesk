import { ApiResponse, SingleItemApiResponse, ListQueryParams } from "@/types/index";

export type AgentStatus = "active" | "inactive";

export type AgentRoles = "admin" | "agent";

export type AgentStatusFilter = AgentStatus | 'all';
export type AgentRolesFilter = AgentRoles | 'all';

export type Agent = {
    id: string;
    name: string;
    email: string;
    phone: string;
    // avatar: string | null;
    role: AgentRoles;
    status: AgentStatus;
    team?: {
        id: string;
        name: string;
    } | null;
    created_at: string;
}

export type AgentsQueryParams = ListQueryParams & {
    search?: string;
    status?: AgentStatus;
    role?: AgentRoles;
    access?: boolean
}

export type AgentsStats = {
    all: number;
    active: number;
    inactive: number;
};

export type CreateAgentPayload = {
    name: string;
    email: string;
    phone: string;
    // avatar?: string | null;
    role: AgentRoles;
    status: AgentStatus;
    teamId?: string | null;
    created_at: string;
}

export type UpdateAgentPayload = Partial<CreateAgentPayload>

export type UpdateAgentServiceParam = { id: string, payload: UpdateAgentPayload }

export type AgentsResponse = ApiResponse<Agent>;
export type AgentResponse = SingleItemApiResponse<Agent>;
export type AgentMutationResponse = SingleItemApiResponse<Agent> & {
    message: string
}

export type AgentFormValues = CreateAgentPayload;

export type CreateUpdateAgentFormProps = {
    defaultValues?: Partial<AgentFormValues>;
    isEdit?: boolean;
    id?: string;
}

export type AgentColumnsProps = {
    onDelete: (agent: Agent) => void;
    canManageActions?: boolean;
}