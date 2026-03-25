import type { AxiosError } from "axios";
import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import { parseApiError } from "../parseApiError";

type Base64FilePayload = {
  filename: string;
  content_base64: string;
};

type StudentErrorDTO = AxiosError & {
  detail: {
    success: boolean;
    error: string;
    message: string;
  };
};

async function fileToBase64(file: File): Promise<Base64FilePayload> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = (reader.result as string).split(",")[1] ?? "";
      resolve({
        filename: file.name,
        content_base64: base64,
      });
    };
    reader.onerror = () =>
      reject(reader.error ?? new Error("File read failed"));
    reader.readAsDataURL(file);
  });
}

export default async function action({ request }: ActionFunctionArgs) {
  try {
    const formData = await request.formData();
    const parsed: Record<string, unknown> = {};

    for (const [key, value] of formData.entries()) {
      // ✅ Files → base64
      if (value instanceof File) {
        parsed[key] = value.size > 0 ? await fileToBase64(value) : null;
        continue;
      }

      if (typeof value === "string") {
        // ✅ Try JSON (arrays / objects)
        try {
          parsed[key] = JSON.parse(value) as unknown;
          continue;
        } catch {}

        // ✅ Booleans
        if (value === "true") {
          parsed[key] = true;
          continue;
        }
        if (value === "false") {
          parsed[key] = false;
          continue;
        }

        // ✅ String fallback
        parsed[key] = String(value);
      }
    }

    const payload = {
      username: String(parsed.username),
      email: String(parsed.email),
      dob: String(parsed.dob),
      gender: parsed.gender,
      phoneData: parsed.phoneData,
      isOtpVerified: Boolean(parsed.isOtpVerified),
      stage: parsed.stage,
      accessibility_needs: parsed.accessibility_needs,
      learning_preferences: parsed.learning_preferences,
      country: parsed.country,
      profile_picture: parsed.profile_picture,
      government_id: parsed.government_id,
      gdpr_and_safeguard: parsed.gdpr_and_safeguard,
      payment_terms: parsed.payment_terms,
      password: String(parsed.password),
      confirm_password: String(parsed.confirm_password),
    };

    await ILearnApi.post("student/register", payload);

    return {
      error: false,
      message: "tutor-signup:tutor_registration_success",
    };
  } catch (error: unknown) {
    const apiError = error as StudentErrorDTO;
    const backendMessage = apiError.detail?.error || apiError.detail?.message;

    return {
      error: true,
      message: `tutor-signup:form_errors.${parseApiError(backendMessage).code}`,
    };
  }
}
