import { ApiResponse, SingleItemApiResponse, ListQueryParams } from "@/types/index";

export type TeamStatus = 'active' | 'inactive';

export type TeamStatusFilter = TeamStatus | 'all';

export type TeamCategory = 'technical' | 'billing' | 'general' | 'feedback';

export type TeamCategoryFilter = TeamCategory | 'all';

export type agentObject = {
    name: string;
    id: string;
}

export type Team = {
    id: string;
    name: string;
    description: string;
    category: TeamCategory;
    agents: agentObject[];
    // agentsCount: number;
    status: TeamStatus;
    created_at: string;
}

export type TeamsQueryParams = ListQueryParams & {
    search?: string;
    status?: TeamStatus;
    category?: TeamCategory;
    access?: boolean;
}

export type TeamColumnsProps = {
    onDelete: (team: Team) => void;
    canManageActions?: boolean;
}

export type TeamsStats = {
    all: number;
    active: number;
    inactive: number;
};

export type TeamsResponse = ApiResponse<Team>
export type TeamResponse = SingleItemApiResponse<Team>

export type CreateTeamPayload = {
    name: string;
    description?: string;
    agents: string[];
    category: TeamCategory;
    status: TeamStatus;
    created_at: string;
}

export type TeamMutationResponse = {
    message: string
}
export type UpdateTeamPayload = Partial<CreateTeamPayload>

export type UpdateTeamServiceParam = { id: string, payload: UpdateTeamPayload }

export type TeamFormValues = CreateTeamPayload;

export type CreateUpdateTeamFormProps = {
    defaultValues?: Partial<TeamFormValues>;
    isEdit?: boolean;
    id?: string;
}