import { laravelAuthedRequest, laravelRequest } from "@/lib/api/laravelClient";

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

export async function registerWithLaravel(input: LaravelRegisterInput) {
    return laravelRequest<LaravelRegisterResponse>("/register", {
        method: "POST",
        body: buildLaravelRegisterBody(input),
    });
}

export async function loginWithLaravel(input: LaravelLoginInput) {
    return laravelRequest<LaravelLoginResponse>("/login", {
        method: "POST",
        body: {
            email: input.email.trim(),
            password: input.password,
        },
    });
}

export async function logoutFromLaravel() {
    return laravelAuthedRequest("/logout", {
        method: "POST",
    });
}

export type LaravelMeResponse = {
    user: LaravelAuthUser;
};

export async function fetchCurrentUser(token?: string) {
    return laravelAuthedRequest<LaravelMeResponse>("/me", {
        method: "GET",
        token,
    });
}

export async function requestLaravelPasswordReset(email: string) {
    return laravelRequest<{ message?: string }>("/forgot-password", {
        method: "POST",
        body: {
            email: email.trim(),
        },
    });
}