import z from "zod";
import {
  required18PlusDobSchema,
  requiredCountrySchema,
  requiredEmailSchema,
  requiredPhoneDataSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";
import { passwordSchema } from "../../password.schema";

const availabilitySchema = z
  .object({
    monday: z.array(z.string()),
    tuesday: z.array(z.string()),
    wednesday: z.array(z.string()),
    thursday: z.array(z.string()),
    friday: z.array(z.string()),
    saturday: z.array(z.string()),
  })
  .strict()
  .refine((data) => Object.values(data).some((day) => day.length > 0), {
    message: "form.required_availability",
  });
export const tutorSignupSchema = z
  .object({
    username: requiredUsernameSchema,
    email: requiredEmailSchema,

    dob: required18PlusDobSchema,
    gender: z
      .object({
        label: z.string().min(1, "form.required_gender"),
        value: z.string().min(1, "form.required_gender"),
      })
      .optional()
      .refine((val) => val !== undefined, {
        error: "form.required_gender",
      }),
    phoneData: requiredPhoneDataSchema,
    isOtpVerified: z.boolean().optional(),
    address_line1: z
      .string()
      .trim()
      .min(1, "form.required_address_line1")
      .min(5, "form.minimum_5_characters"),
    address_line2: z.string().trim().optional(),
    city: z.string().trim().min(1, "form.required_city"),
    postal_code: z.string().trim().min(1, "form.required_postal_code"),
    country: requiredCountrySchema,
    experience_years: z
      .string()
      .min(1, "form.required_experience_years")
      .refine((val) => Number(val) >= 1 && Number(val) <= 99, {
        message: "form.experience_years_must_be_positive",
      }),
    bio: z
      .string()
      .trim()
      .min(60, "form.required_bio")
      .max(1000, "form.bio_too_long"),

    cv: z
      .instanceof(File, { error: "form.required_cv" })
      .nullable()
      .refine((file) => file !== null && file.size > 0, "form.required_cv"),

    certificate: z
      .instanceof(File)
      .optional()
      .nullable()
      .refine((file) => file == null || file.size > 0, {
        message: "form.invalid_certificate",
      }),

    qualification: z
      .object({
        value: z.string().min(1, "form.required_qualification"),
        label: z.string().min(1, "form.required_qualification"),
      })
      .optional()
      .refine((val) => val !== undefined, {
        error: "form.required_qualification",
      }),
    other_certifications: z
      .array(z.string().min(1, "form.required_other_certifications"))
      .min(1, "form.required_other_certifications"),
    teaching_subjects: z
      .array(z.string().min(1, "form.required_teaching_subjects"))
      .min(1, "form.required_teaching_subjects"),
    age_group: z
      .array(z.string().min(1, "form.required_age_group"))
      .min(1, "form.required_age_group"),
    profile_picture: z
      .instanceof(File, { error: "form.required_profile_picture" })
      .nullable()
      .refine(
        (file) => file !== null && file.size > 0,
        "form.required_profile_picture",
      ),

    signature: z
      .string()
      .min(1, "form.required_signature")
      .refine((val) => val.startsWith("data:image/png;base64,"), {
        message: "form.invalid_signature",
      }),

    government_id: z
      .instanceof(File, { error: "form.required_government_id" })
      .nullable()
      .refine(
        (file) => file !== null && file.size > 0,
        "form.required_government_id",
      ),

    gdpr_and_safeguard: z.boolean().refine((val) => val === true, {
      error: "form.required_gdpr_safeguard",
    }),
    payment_terms: z.boolean().refine((val) => val === true, {
      error: "form.required_payment_terms",
    }),
    upload_consent: z.boolean().refine((val) => val === true, {
      error: "form.required_upload_consent",
    }),

    dbs_check: z
      .instanceof(File, { error: "form.required_dbs_check" })
      .nullable()
      .refine(
        (file) => file !== null && file.size > 0,
        "form.required_dbs_check",
      ),

    dbs_issue_date: z
      .string()
      .nullable()
      .refine((val) => val !== null && val.trim().length > 0, {
        message: "form.required_dbs_issue_date",
      }),
    certificate_number: z
      .string()
      .trim()
      .min(1, "form.required_certificate_number")
      .min(5, "form.minimum_5_characters"),
    dbs_reason: z
      .string()
      .trim()
      .min(1, "form.required_dbs_reason")
      .min(10, "form.minimum_10_characters"),
    availability: availabilitySchema,

    customAvailabilityNote: z
      .string()
      .max(500, "form.availability_note_too_long")
      .optional(),
    hourly_rate: z
      .string()
      .min(1, "form.required_hourly_rate")
      .refine((val) => Number(val) > 0, {
        message: "form.hourly_rate_must_be_positive",
      }),
    currency: z
      .object({
        value: z.string().min(1, "form.required_currency"),
        label: z.string().min(1, "form.required_currency"),
      })
      .optional()
      .refine((val) => val !== null && val !== undefined, {
        message: "form.required_currency",
      }),
    password: passwordSchema,
    confirm_password: z.string(),
  })
  .refine((data) => data.password == data.confirm_password, {
    message: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export type TutorSignupFormType = z.infer<typeof tutorSignupSchema>;
