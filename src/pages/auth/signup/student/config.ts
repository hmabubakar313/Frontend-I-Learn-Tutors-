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
