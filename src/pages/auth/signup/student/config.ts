import type { FieldPath } from "react-hook-form";
import type { AutocompleteOption } from "@/components/new/Form/Autocomplete";
import type { StudentSignupFormType } from "./schema";

export const keyStageOptions: AutocompleteOption[] = [
  { value: "key_stage_1", label: "key_stages.stage_1" },
  { value: "key_stage_2", label: "key_stages.stage_2" },
  { value: "key_stage_3", label: "key_stages.stage_3" },
  { value: "key_stage_4", label: "key_stages.stage_4" },
  { value: "a_levels", label: "key_stages.a_levels" },
  { value: "college", label: "key_stages.college" },
  { value: "adult", label: "key_stages.adult" },
];

export const stepFields: Record<number, FieldPath<StudentSignupFormType>[]> = {
  1: [
    "username",
    "dob",
    "gender",
    "country",
    "stage",
    "phoneData.dirtyPhoneNumber",
    "accessibility_needs",
    "learning_preferences",
  ],
  2: [
    "profile_picture",
    "government_id",
    "gdpr_and_safeguard",
    "payment_terms",
  ],
  3: ["email", "username", "password", "confirm_password"],
};

export async function studentSignupPayload(data: StudentSignupFormType) {
  return {
    username: data.username.trim(),

    stage: data.stage,
    gender: data.gender,

    dob: data.dob,

    country: data.country,

    phone_number: data.phoneData,
    country_code: data.phoneData,

    accessibility_needs: data.accessibility_needs || [],
    learning_preferences: data.learning_preferences || [],

    email: data.email,
    password: data.password,
    confirm_password: data.confirm_password,

    gdpr_and_safeguard: data.gdpr_and_safeguard,
    payment_terms: data.payment_terms,

    government_id: data.government_id
      ? await fileToBase64(data.government_id)
      : null,

    profile_picture: data.profile_picture
      ? await fileToBase64(data.profile_picture)
      : null,
  };
}

const fileToBase64 = (file: File) =>
  new Promise<{ filename: string; content_base64: string }>(
    (resolve, reject) => {
      const reader = new FileReader();

      reader.onloadend = () => {
        const base64 = (reader.result as string).split(",")[1];

        resolve({
          filename: file.name,
          content_base64: base64,
        });
      };

      reader.onerror = reject;
      reader.readAsDataURL(file);
    },
  );
