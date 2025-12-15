import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import z from "zod";

export const signupSchema = z
  .object({
    user_type: z.enum(["student", "tutor", "parent"], {
      message: "form.required_role",
    }),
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
    gender: z.enum(["male", "female", "other"], {
      message: "form.required_gender",
    }),
    country: z.object({
      value: z.string().min(1, "form.required_country"),
      label: z.string().min(1, "form.required_country"),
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
    accessibilityNeed: z
      .array(z.enum(["BSL", "BRAILLE", "DYSLEXIA_FONT", "AUTISM_FRIENDLY"]))
      .min(1, "form.required_accessibility_needs"),
    learningPreferences: z
      .array(z.enum(["VISUAL", "AUDITORY", "KINESTHETIC"]))
      .min(1, "form.required_learning_preferences"),
    governmentId: z
      .instanceof(File, { message: "form.required_government_id" })
      .refine((file) => file.size > 0, "form.required_government_id")
      .nullable()
      .refine((data) => data !== null, {
        message: "form.required_government_id",
      }),
    profilePicture: z
      .instanceof(File, { message: "form.required_profile_picture" })
      .refine((file) => file.size > 0, "form.required_profile_picture")
      .nullable()
      .refine((data) => data !== null, {
        message: "form.required_profile_picture",
      }),
    email: z.email("form.invalid_email").min(1, "form.required_email"),
    username: z
      .string()
      .min(3, "form.username_too_short")
      .max(30, "form.username_too_long"),
    password: z.string().min(8, "form.password_too_short"),
    confirmPassword: z.string(),
    gdprAndSafeguard: z.boolean().refine((val) => val === true, {
      message: "form.required_gdpr_safeguard",
    }),
    paymentTerms: z.boolean().refine((val) => val === true, {
      message: "form.required_payment_terms",
    }),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "form.passwords_do_not_match",
    path: ["confirmPassword"],
  });

export type SignupFormType = z.infer<typeof signupSchema>;
