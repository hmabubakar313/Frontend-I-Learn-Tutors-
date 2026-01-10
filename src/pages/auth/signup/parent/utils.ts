import type { ParentSignupFormType } from "./schema";

export const stepFields: Record<number, (keyof ParentSignupFormType)[]> = {
  1: [
    "username",
    "email",
    "password",
    "confirm_password",
    "country",
    "phoneData",
  ],
  2: ["otp"],
  3: [
    "government_id",
    "supporting_document",
    "confirm_legal_parent_or_guardian",
  ],
  4: [],
  5: [],
};
