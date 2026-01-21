import type { FieldPath } from "react-hook-form";
import type { ParentSignupFormType } from "./schema";

export const stepFields: Record<number, FieldPath<ParentSignupFormType>[]> = {
  1: [
    "username",
    "email",
    "password",
    "confirm_password",
    "country",
    "phoneData.dirtyPhoneNumber",
  ],
  2: [],
  3: [
    "government_id",
    "supporting_document",
    "confirm_legal_parent_or_guardian",
  ],
  4: [],
  5: [],
};
