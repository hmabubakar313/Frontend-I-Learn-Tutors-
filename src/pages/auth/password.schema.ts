// resetPassword.schema.ts
import { z } from "zod";

export const passwordSchema = z
  .string()
  .min(1, "form.required_password")
  .min(8, "form.password_min_length")
  .regex(/[a-z]/, "form.password_lowercase")
  .regex(/[A-Z]/, "form.password_uppercase")
  .regex(/\d/, "form.password_number")
  .regex(/[!@#$%^&*]/, "form.password_special_char");
