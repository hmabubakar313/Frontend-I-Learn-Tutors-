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
