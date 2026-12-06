import { NextResponse } from "next/server";
import { ZodError, type ZodType } from "zod";

const MAX_REQUEST_BODY_BYTES = 32 * 1024;

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly headers?: HeadersInit,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    throw new ApiError("An Origin header is required for this request.", 403);
  }

  let parsedOrigin: URL;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    throw new ApiError("This request origin is not allowed.", 403);
  }

  if (origin !== parsedOrigin.origin || parsedOrigin.origin !== new URL(request.url).origin) {
    throw new ApiError("This request origin is not allowed.", 403);
  }
}

export function privateJson(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init);
  response.headers.set("Cache-Control", "private, no-store, max-age=0");
  return response;
}

export async function readJson<T>(
  request: Request,
  schema: ZodType<T>,
): Promise<T> {
  const contentType = request.headers
    .get("content-type")
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (contentType !== "application/json") {
    throw new ApiError("Content-Type must be application/json.", 415);
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength !== null) {
    const declaredLength = Number(contentLength);
    if (!Number.isSafeInteger(declaredLength) || declaredLength < 0) {
      throw new ApiError("Content-Length is invalid.", 400);
    }
    if (declaredLength > MAX_REQUEST_BODY_BYTES) {
      throw new ApiError("Request body is too large.", 413);
    }
  }

  const reader = request.body?.getReader();
  if (!reader) throw new ApiError("Request body must be valid JSON.", 400);

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalBytes += value.byteLength;
    if (totalBytes > MAX_REQUEST_BODY_BYTES) {
      await reader.cancel();
      throw new ApiError("Request body is too large.", 413);
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  let body: unknown;
  try {
    body = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch (error) {
    if (error instanceof TypeError) {
      throw new ApiError("Request body must be valid UTF-8.", 400);
    }
    throw new ApiError("Request body must be valid JSON.", 400);
  }

  const result = schema.safeParse(body);
  if (!result.success) {
    throw result.error;
  }

  return result.data;
}

export function apiErrorResponse(error: unknown) {
  if (error instanceof ApiError) {
    const response = NextResponse.json(
      { error: error.message },
      { status: error.status, headers: error.headers },
    );
    response.headers.set("Cache-Control", "no-store");
    return response;
  }

  if (error instanceof ZodError) {
    const response = NextResponse.json(
      {
        error: "Please correct the highlighted fields.",
        issues: error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
    return response;
  }

  console.error("Unexpected API error:", error);
  return NextResponse.json(
    { error: "An unexpected server error occurred." },
    { status: 500, headers: { "Cache-Control": "no-store" } },
  );
}
