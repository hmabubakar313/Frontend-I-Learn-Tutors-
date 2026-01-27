import { AxiosError } from "axios";
import type { ActionFunction } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";

type Base64FilePayload = {
  filename: string;
  content_base64: string;
};

async function fileToBase64(file: File): Promise<Base64FilePayload> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1] ?? "";
      resolve({ filename: file.name, content_base64: base64 });
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

export const action: ActionFunction = async ({ request }) => {
  if (request.method !== "POST") {
    throw new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const fd = await request.formData();

    // Build raw object (duplicate keys => arrays)
    const raw: Record<string, unknown> = {};
    for (const [k, v] of fd.entries()) {
      if (k in raw) {
        const prev = raw[k];
        raw[k] = Array.isArray(prev) ? [...prev, v] : [prev, v];
      } else {
        raw[k] = v;
      }
    }

    const isRealFile = (v: unknown): v is File =>
      v instanceof File && v.name !== "" && v.size > 0;

    const tryParseJson = (v: unknown): unknown => {
      if (typeof v !== "string") return v;
      const s = v.trim();
      const looksJson =
        (s.startsWith("{") && s.endsWith("}")) ||
        (s.startsWith("[") && s.endsWith("]"));
      if (!looksJson) return v;

      try {
        return JSON.parse(v);
      } catch {
        return v;
      }
    };

    // Transform
    const payload: Record<string, unknown> = {};

    for (const [key, value] of Object.entries(raw)) {
      // File
      if (isRealFile(value)) {
        payload[key] = await fileToBase64(value);
        continue;
      }

      // Array (files or strings/json)
      if (Array.isArray(value)) {
        payload[key] = await Promise.all(
          value.map(async (v) => {
            if (isRealFile(v)) return fileToBase64(v);
            const parsed = tryParseJson(v);
            if (
              parsed &&
              typeof parsed === "object" &&
              !Array.isArray(parsed) &&
              "value" in parsed
            ) {
              return (parsed as { value: unknown }).value;
            }
            return parsed;
          }),
        );
        continue;
      }

      // String/object
      const parsed = tryParseJson(value);

      // if it’s select-like {value,label}, send only value
      if (
        parsed &&
        typeof parsed === "object" &&
        !Array.isArray(parsed) &&
        "value" in parsed
      ) {
        payload[key] = (parsed as { value: unknown }).value;
        continue;
      }

      payload[key] = parsed;
    }

    // Normalize primitives (top-level only)
    for (const [k, v] of Object.entries(payload)) {
      if (typeof v !== "string") continue;
      if (v === "true") payload[k] = true;
      else if (v === "false") payload[k] = false;
      else if (v === "null") payload[k] = null;
      else if (/^-?\d+(\.\d+)?$/.test(v)) payload[k] = Number(v);
    }

    console.log("Tutor Signup Payload:", payload);

    await ILearnApi.post("tutor/register", payload);

    return { error: null, message: "Business Updated Successfully" };
  } catch (error) {
    if (error instanceof AxiosError) {
      return { error: true, message: error.response?.data };
    }
    return { error: true, message: String(error) };
  }
};
