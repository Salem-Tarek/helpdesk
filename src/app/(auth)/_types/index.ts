import { SingleItemApiResponse } from "@/types/index";

export type AuthUser = {
    id: string;
    name: string;
    email: string;
    role: string;
}

export type LoginPayload = {
    email: string;
    password: string;
}

export type LoginResponse = SingleItemApiResponse<AuthUser> & {
    message: string
}