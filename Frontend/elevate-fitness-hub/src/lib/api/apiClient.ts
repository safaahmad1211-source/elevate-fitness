import type { ZodType } from "zod";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface ApiRequestOptions<TResponse> {
  method?: HttpMethod;
  headers?: HeadersInit;
  body?: unknown;
  signal?: AbortSignal;
  schema?: ZodType<TResponse>;
  expectJson?: boolean;
}

interface ApiErrorPayload {
  message?: string;
  code?: string;
  details?: unknown;
}

export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(message: string, status: number, payload?: ApiErrorPayload) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = payload?.code;
    this.details = payload?.details;
  }
}

function buildHeaders(body: unknown, headers?: HeadersInit): Headers {
  const nextHeaders = new Headers(headers);
  nextHeaders.set("Accept", "application/json");

  if (body !== undefined && !nextHeaders.has("Content-Type")) {
    nextHeaders.set("Content-Type", "application/json");
  }

  return nextHeaders;
}

function parseErrorMessage(data: unknown, fallbackMessage: string): string {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof (data as { message?: unknown }).message === "string"
  ) {
    return (data as { message: string }).message;
  }

  return fallbackMessage;
}

function parseErrorDetails(data: unknown): unknown {
  if (typeof data === "object" && data !== null && "errors" in data) {
    return (data as { errors?: unknown }).errors;
  }

  return undefined;
}

async function parseResponseBody(response: Response): Promise<unknown> {
  const rawText = await response.text();

  if (!rawText) {
    return null;
  }

  try {
    return JSON.parse(rawText) as unknown;
  } catch {
    return rawText;
  }
}

export async function apiRequest<TResponse = unknown>(
  input: string,
  options: ApiRequestOptions<TResponse> = {}
): Promise<TResponse> {
  const {
    method = "GET",
    headers,
    body,
    signal,
    schema,
    expectJson = true,
  } = options;

  const response = await fetch(input, {
    method,
    headers: buildHeaders(body, headers),
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  const data = expectJson ? await parseResponseBody(response) : null;

  if (!response.ok) {
    throw new ApiError(parseErrorMessage(data, "Request failed"), response.status, {
      details: parseErrorDetails(data),
    });
  }

  if (expectJson && schema) {
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      throw new ApiError("Invalid server response", response.status, {
        code: "INVALID_RESPONSE",
        details: parsed.error.flatten(),
      });
    }

    return parsed.data;
  }

  return data as TResponse;
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (error instanceof ApiError) {
    return error.message || fallback;
  }

  if (error instanceof Error) {
    return error.message || fallback;
  }

  return fallback;
}
