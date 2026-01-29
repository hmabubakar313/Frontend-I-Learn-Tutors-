import { ZodError } from "zod";

interface ApiErrorResponse {
  response?: {
    data?: unknown;
  };
}
export function getUploadErrorMessage(
  code: string,
  // biome-ignore lint/suspicious/noExplicitAny: There will be different keys
  params?: Record<string, any>,
) {
  switch (code) {
    case "file-too-large":
      return { key: "file_too_large", params };
    case "file-invalid-type":
      return { key: "file_invalid_type", params };
    case "too-many-files":
      return { key: "too_many_files", params };
    default:
      return { key: "default", params };
  }
}

/**
 * Extracts a readable error message string from multiple possible error types.
 * Handles:
 *  - Zod validation errors
 *  - API errors with raw string responses (res.json("message"))
 *  - Axios-like error objects
 *  - Generic Error or string values
 */
export function parseErrorMessage(error: unknown): string {
  // ✅ 1. Handle Zod validation errors
  if (error instanceof ZodError) {
    const firstIssue = error.issues[0];
    if (firstIssue?.message) return firstIssue.message;
    return "Validation failed. Please check your input.";
  }

  // ✅ 2. Handle backend/API errors
  const maybeApiError = error as ApiErrorResponse;
  const apiData = maybeApiError?.response?.data;

  // Case 1: Backend sends a plain string (res.json("Something went wrong"))
  if (typeof apiData === "string" && apiData.trim().length > 0) {
    return apiData;
  }

  // Case 2: Backend sends an object with message key
  if (
    typeof apiData === "object" &&
    apiData !== null &&
    "message" in apiData &&
    typeof (apiData as { message: unknown }).message === "string"
  ) {
    return (apiData as { message: string }).message;
  }

  // ✅ 3. Native JS Error
  if (error instanceof Error && error.message) {
    return error.message;
  }

  // ✅ 4. Plain string error
  if (typeof error === "string") {
    return error;
  }

  // ✅ 5. Fallback
  return "Something went wrong. Please try again.";
}
