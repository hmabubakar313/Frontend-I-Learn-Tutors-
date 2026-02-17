export type ApiErrorCode =
  | "validation_error"
  | "email_exists"
  | "file_size_exceeded"
  | "minimum_5_characters"
  | "server_error";

const possibleErrorKeyMapping: Record<ApiErrorCode, string> = {
  validation_error: "form_errors.validation_error",
  email_exists: "form_errors.email_exists",
  file_size_exceeded: "form_errors.file_size_exceeded",
  server_error: "form_errors.server_error",
  minimum_5_characters: "form_errors.minimum_5_characters",
};

export function parseApiError(backendMessage?: string): {
  code: ApiErrorCode;
  messageKey: string;
} {
  if (!backendMessage) {
    return {
      code: "server_error",
      messageKey: possibleErrorKeyMapping.server_error,
    };
  }

  const message = backendMessage.toLowerCase();

  if (message.includes("email already") || message.includes("already exists")) {
    return {
      code: "email_exists",
      messageKey: possibleErrorKeyMapping.email_exists,
    };
  }

  if (message.includes("validation") || message.includes("required")) {
    return {
      code: "validation_error",
      messageKey: possibleErrorKeyMapping.validation_error,
    };
  }

  if (message.includes("file") && message.includes("size")) {
    return {
      code: "file_size_exceeded",
      messageKey: possibleErrorKeyMapping.file_size_exceeded,
    };
  }

  if (
    message.includes("at least 5 characters") ||
    message.includes("minimum 5 characters")
  ) {
    return {
      code: "minimum_5_characters",
      messageKey: possibleErrorKeyMapping.minimum_5_characters,
    };
  }

  return {
    code: "server_error",
    messageKey: possibleErrorKeyMapping.server_error,
  };
}
