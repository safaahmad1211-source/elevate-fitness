import { apiRequest } from "@/lib/api/apiClient";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api";

export type LaravelRegisterInput = {
    firstName: string;
    lastName?: string;
    email: string;
    password: string;
};

export type LaravelRegisterResponse = {
    message?: string;
};

export type LaravelLoginInput = {
    email: string;
    password: string;
};

export type LaravelAuthUser = {
    id: number;
    name?: string | null;
    first_name?: string | null;
    last_name?: string | null;
    email: string;
    role: "admin" | "trainer" | "member";
    avatar_url?: string | null;
};

export type LaravelLoginResponse = {
    token: string;
    user: LaravelAuthUser;
};

function buildLaravelRegisterBody(input: LaravelRegisterInput) {
    return {
        first_name: input.firstName.trim(),
        last_name: (input.lastName ?? "").trim(),
        email: input.email.trim(),
        password: input.password,
    };
}

function getAuthHeaders() {
    const token = localStorage.getItem("token") ?? "";

    return {
        Authorization: `Bearer ${token}`,
    };
}

export async function registerWithLaravel(input: LaravelRegisterInput) {
    return apiRequest<LaravelRegisterResponse>(`${API_BASE_URL}/register`, {
        method: "POST",
        body: buildLaravelRegisterBody(input),
    });
}

export async function loginWithLaravel(input: LaravelLoginInput) {
    return apiRequest<LaravelLoginResponse>(`${API_BASE_URL}/login`, {
        method: "POST",
        body: {
            email: input.email.trim(),
            password: input.password,
        },
    });
}

export async function logoutFromLaravel() {
    return apiRequest(`${API_BASE_URL}/logout`, {
        method: "POST",
        headers: getAuthHeaders(),
    });
}