import z from "zod";
import {
  requiredCountrySchema,
  requiredEmailSchema,
  requiredPhoneDataSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";
import { passwordSchema } from "../../password.schema";

export const parentSignupSchema = z
  .object({
    parent_role: z.string().min(1, "parent-signup.form.parent_role.required"),

    username: requiredUsernameSchema,
    email: requiredEmailSchema,
    password: passwordSchema,
    confirm_password: z.string().min(1, "form.required_confirm_password"),
    country: requiredCountrySchema,
    phoneData: requiredPhoneDataSchema,
    isOtpVerified: z.boolean().optional(),
    government_id: z
      .instanceof(File, { message: "form.required_government_id" })
      .refine((file) => file.size > 0, "form.required_government_id")
      .nullable(),
    supporting_document: z
      .instanceof(File, {
        message: "parent-signup:form.required.supporting_document",
      })
      .refine(
        (file) => file.size > 0,
        "parent-signup:form.required.supporting_document",
      )
      .nullable(),
    confirm_legal_parent_or_guardian: z
      .boolean()
      .refine((val) => val === true, {
        message: "parent-signup:form.required.confirm_legal_parent_or_guardian",
      }),
  })
  .superRefine((data, ctx) => {
    // Gate mismatch until user has typed something in confirm field
    // (so you don't show mismatch error prematurely)
    if (data.confirm_password && data.password !== data.confirm_password) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "form.passwords_do_not_match",
        path: ["confirm_password"],
      });
    }
  });

export type ParentSignupFormType = z.infer<typeof parentSignupSchema>;
