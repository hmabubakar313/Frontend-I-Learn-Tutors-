import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import z from "zod";

export const studentSignupSchema = z
  .object({
    name: z
      .string()
      .min(1, "form.required_full_name")
      .max(100, "form.full_name_too_long"),
    dob: z.string().min(1, "form.required_dob"),
    stage: z
      .object({
        value: z.string().min(1, "form.required_keystage"),
        label: z.string().min(1, "form.required_keystage"),
      })
      .refine(
        (data) => data.value !== "" && data.label !== "",
        "form.required_keystage",
      ),
    gender: z
      .object({
        label: z.string().min(1, "form.required_gender"),
        value: z.string().min(1, "form.required_gender"),
      })
      .optional()
      .refine((val) => val !== undefined, {
        error: "form.required_gender",
      }),
    country: z
      .object({
        value: z.string().min(1, "form.required_country"),
        label: z.string().min(1, "form.required_country"),
      })
      .optional()
      .refine((val) => val !== null && val !== undefined, {
        error: "form.required_country",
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
          error: "form.invalid_phone_number",
        },
      ),
    accessibility_needs: z
      .array(z.enum(["BSL", "BRAILLE", "DYSLEXIA_FONT", "AUTISM_FRIENDLY"]))
      .min(1, "form.required_accessibility_needs"),
    learning_preferences: z
      .array(z.enum(["VISUAL", "AUDITORY", "KINESTHETIC"]))
      .min(1, "form.required_learning_preferences"),
    government_id: z
      .instanceof(File, { error: "form.required_government_id" })
      .refine((file) => file.size > 0, "form.required_government_id")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_government_id",
      }),
    profile_picture: z
      .instanceof(File, { error: "form.required_profile_picture" })
      .refine((file) => file.size > 0, "form.required_profile_picture")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_profile_picture",
      }),
    email: z.email("form.invalid_email").min(1, "form.required_email"),
    username: z
      .string()
      .min(3, "form.username_too_short")
      .max(30, "form.username_too_long"),
    password: z.string().min(8, "form.password_too_short"),
    confirm_password: z.string(),
    gdpr_and_safeguard: z.boolean().refine((val) => val === true, {
      error: "form.required_gdpr_safeguard",
    }),
    payment_terms: z.boolean().refine((val) => val === true, {
      error: "form.required_payment_terms",
    }),
  })
  .refine((data) => data.password == data.confirm_password, {
    error: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export type StudentSignupFormType = z.infer<typeof studentSignupSchema>;
