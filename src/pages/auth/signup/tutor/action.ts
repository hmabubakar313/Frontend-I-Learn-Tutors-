import type { AxiosError } from "axios";
import type { ActionFunctionArgs } from "react-router-dom";
import ILearnApi from "@/api/ILearnApi";
import { parseApiError } from "../parseApiError";

type Base64FilePayload = {
  filename: string;
  content_base64: string;
};

type TutorErrorDTO = AxiosError & {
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

export async function action({ request }: ActionFunctionArgs) {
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

      address_line1: String(parsed.address_line1),
      address_line2: String(parsed.address_line2),
      city: String(parsed.city),
      postal_code: String(parsed.postal_code),
      country: parsed.country,

      experience_years: String(parsed.experience_years),
      bio: String(parsed.bio),

      cv: parsed.cv,
      certificate: parsed.certificate,

      qualification: parsed.qualification,
      other_certifications: parsed.other_certifications,
      teaching_subjects: parsed.teaching_subjects,
      age_group: parsed.age_group,

      profile_picture: parsed.profile_picture,
      government_id: parsed.government_id,

      gdpr_and_safeguard: parsed.gdpr_and_safeguard,
      payment_terms: parsed.payment_terms,
      upload_consent: parsed.upload_consent,

      dbs_check: parsed.dbs_check,
      dbs_issue_date: parsed.dbs_issue_date,
      certificate_number: String(parsed.certificate_number),
      dbs_reason: parsed.dbs_reason,

      availability: parsed.availability,
      customAvailabilityNote: String(parsed.customAvailabilityNote),

      hourly_rate: String(parsed.hourly_rate),
      currency: parsed.currency,

      password: String(parsed.password),
      confirm_password: String(parsed.confirm_password),
    };

    await ILearnApi.post("tutor/register", payload);

    return {
      error: false,
      message: "tutor-signup:tutor_registration_success",
    };
  } catch (error: unknown) {
    const apiError = error as TutorErrorDTO;
    const backendMessage = apiError.detail?.error || apiError.detail?.message;

    return {
      error: true,
      message: `tutor-signup:form_errors.${parseApiError(backendMessage).code}`,
    };
  }
}
