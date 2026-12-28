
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

export type LoginBackendResponse = {
    user: AuthUser;
    token: string;
    message?: string;
};

export type LoginResponse = {
    user: AuthUser;
    message: string;
};

export type CurrentUserResponse = {
    user: AuthUser;
    message: string;
};

export type LogoutResponse = {
    message: string;
};