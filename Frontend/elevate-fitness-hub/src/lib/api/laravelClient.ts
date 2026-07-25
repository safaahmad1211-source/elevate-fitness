import { apiRequest } from "./apiClient";
import { env } from "@/lib/env";

type LaravelRequestOptions<TResponse> = {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    headers?: HeadersInit;
    expectJson?: boolean;
};

function getAuthHeaders(token?: string): HeadersInit {
    const resolvedToken = token ?? localStorage.getItem("token") ?? "";

    return resolvedToken ? { Authorization: `Bearer ${resolvedToken}` } : {};
}

export async function laravelRequest<TResponse = unknown>(
    path: string,
    options: LaravelRequestOptions<TResponse> = {}
): Promise<TResponse> {
    const { method = "GET", body, headers, expectJson = true } = options;

    return apiRequest<TResponse>(`${env.laravelApiBaseUrl}${path}`, {
        method,
        body,
        headers,
        expectJson,
    });
}

export async function laravelAuthedRequest<TResponse = unknown>(
    path: string,
    options: LaravelRequestOptions<TResponse> & { token?: string } = {}
): Promise<TResponse> {
    const { token, headers, ...rest } = options;

    return laravelRequest<TResponse>(path, {
        ...rest,
        headers: {
            ...getAuthHeaders(token),
            ...headers,
        },
    });
}
