import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import z from "zod";

export const tutorSignupSchema = z
  .object({
    name: z
      .string()
      .min(1, "form.required_full_name")
      .max(100, "form.full_name_too_long"),
    email: z.email("form.invalid_email").min(1, "form.required_email"),

    dob: z.string().min(1, "form.required_dob"),
    gender: z
      .object({
        label: z.string().min(1, "form.required_gender"),
        value: z.string().min(1, "form.required_gender"),
      })
      .optional()
      .refine((val) => val !== undefined, {
        error: "form.required_gender",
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
    address_line1: z.string().min(1, "form.required_address_line1"),
    address_line2: z.string().optional(),
    city: z.string().min(1, "form.required_city"),
    postal_code: z.string().min(1, "form.required_postal_code"),
    country: z
      .object({
        value: z.string().min(1, "form.required_country"),
        label: z.string().min(1, "form.required_country"),
      })
      .optional()
      .refine((val) => val !== null && val !== undefined, {
        message: "form.required_country",
      }),
    experience_years: z
      .string()
      .min(1, "form.required_experience_years")
      .refine((val) => Number(val) >= 0, {
        message: "form.experience_years_must_be_positive",
      }),
    bio: z.string().min(60, "form.required_bio").max(1000, "form.bio_too_long"),
    cv: z
      .instanceof(File, { error: "form.required_cv" })
      .refine((file) => file.size > 0, "form.required_cv")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_cv",
      }),
    certificate: z
      .instanceof(File, { error: "form.required_certificate" })
      .refine((file) => file.size > 0, "form.required_certificate")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_certificate",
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
      .refine((file) => file.size > 0, "form.required_profile_picture")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_profile_picture",
      }),
    government_id: z
      .instanceof(File, { error: "form.required_government_id" })
      .refine((file) => file.size > 0, "form.required_government_id")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_government_id",
      }),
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
      .refine((file) => file.size > 0, "form.required_dbs_check")
      .nullable()
      .refine((data) => data !== null, {
        error: "form.required_dbs_check",
      }),
    dbs_issue_date: z.string().min(1, "form.required_dbs_issue_date"),
    certificate_number: z.string().min(1, "form.required_certificate_number"),
    dbs_reason: z.string().min(1, "form.required_dbs_reason"),
    availability: z
      .strictObject({
        monday: z.array(z.string()),
        tuesday: z.array(z.string()),
        wednesday: z.array(z.string()),
        thursday: z.array(z.string()),
        friday: z.array(z.string()),
        saturday: z.array(z.string()),
      })
      .default({
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
        saturday: [],
      })
      .refine(
        (data) => {
          // Check if at least one day has availability
          return Object.values(data).some((day) => day.length > 0);
        },
        {
          message: "form.required_availability",
        },
      ),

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
    teaching_mode: z.string().min(1, "form.required_teaching_mode"),

    username: z
      .string()
      .min(5, "form.username_too_short")
      .max(30, "form.username_too_long"),
    password: z.string().min(8, "form.password_too_short"),
    confirm_password: z.string(),
  })
  .refine((data) => data.password == data.confirm_password, {
    message: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export type TutorSignupFormType = z.infer<typeof tutorSignupSchema>;

// availability: z
//   .object({
//     monday: z.array(z.string()).default([]),
//     tuesday: z.array(z.string()).default([]),
//     wednesday: z.array(z.string()).default([]),
//     thursday: z.array(z.string()).default([]),
//     friday: z.array(z.string()).default([]),
//     saturday: z.array(z.string()).default([]),
//   })
//   .refine(
//     (data) => {
//       // Check if at least one day has availability
//       return Object.values(data).some((day) => day.length > 0);
//     },
//     {
//       message: "form.required_availability",
//     }
//   ),
