import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import z from "zod";
import { passwordSchema } from "../../password.schema";

export const parentSignupSchema = z
  .object({
    parent_role: z.string().min(1, "parent-signup.form.parent_role.required"),

    username: z
      .string()
      .min(5, "form.username_too_short")
      .max(30, "form.username_too_long"),
    email: z.email("form.invalid_email").min(1, "form.required_email"),
    password: passwordSchema,
    confirm_password: z.string(),
    country: z
      .object({
        value: z.string().min(1, "form.required_country"),
        label: z.string().min(1, "form.required_country"),
      })
      .optional()
      .refine((val) => val !== null && val !== undefined, {
        message: "form.required_country",
      }),
    phoneData: z
      .object({
        dirtyPhoneNumber: z.string().min(1, "form.required_phone_number"),
        rawPhoneNumber: z.number(),
        countryData: z
          .object({
            name: z.string(),
            dialCode: z.string(),
            countryCode: z.string(),
            format: z.string(),
          })
          .optional(),
      })
      .refine(
        (data) =>
          isValidPhoneNumber(data.rawPhoneNumber.toString(), {
            defaultCountry:
              data.countryData?.countryCode.toUpperCase() as CountryCode,
          }),
        {
          path: ["dirtyPhoneNumber"],
          message: "form.invalid_phone_number",
        },
      ),
    otp: z.string().min(1, "parent-signup.form.required_otp"),
    isOtpVerified: z.boolean().optional(),
    government_id: z
      .instanceof(File, { error: "form.required_government_id" })
      .refine((file) => file.size > 0, "form.required_government_id")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_government_id",
      }),
    supporting_document: z
      .instanceof(File, {
        error: "parent-signup:form.required.supporting_document",
      })
      .refine(
        (file) => file.size > 0,
        "parent-signup:form.required.supporting_document",
      )
      .nullable()
      .refine((data) => data !== null, {
        error: "parent-signup:form.required.supporting_document",
      }),
    confirm_legal_parent_or_guardian: z
      .boolean()
      .refine((val) => val === true, {
        error: "parent-signup:form.required.confirm_legal_parent_or_guardian",
      }),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export type ParentSignupFormType = z.infer<typeof parentSignupSchema>;
