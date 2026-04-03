import dayjs from "dayjs";
import z from "zod";
import {
  requiredCountrySchema,
  requiredEmailSchema,
  requiredPhoneDataSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";
import { passwordSchema } from "../../password.schema";

const commonStudentFields = {
  username: requiredUsernameSchema,
  stage: z
    .object({
      value: z.string().min(1, "form.required_keystage"),
      label: z.string().min(1, "form.required_keystage"),
    })
    .optional()
    .refine((data) => data !== undefined, {
      error: "form.required_keystage",
    }),
  gender: z
    .object({
      label: z.string().min(1, "form.required_gender"),
      value: z.string().min(1, "form.required_gender"),
    })
    .optional()
    .refine((val) => val !== undefined, {
      error: "form.required_gender",
    }),
  country: requiredCountrySchema,
  phoneData: requiredPhoneDataSchema,
  isOtpVerified: z.boolean().optional(),
  accessibility_needs: z
    .array(z.enum(["BSL", "BRAILLE", "DYSLEXIA_FONT", "AUTISM_FRIENDLY"]))
    .optional(),
  learning_preferences: z.array(
    z.enum(["VISUAL", "AUDITORY", "KINESTHETIC"]).optional(),
  ),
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
  email: requiredEmailSchema,
  password: passwordSchema,
  confirm_password: z.string(),
  gdpr_and_safeguard: z.boolean().refine((val) => val === true, {
    error: "form.required_gdpr_safeguard",
  }),
  payment_terms: z.boolean().refine((val) => val === true, {
    error: "form.required_payment_terms",
  }),
};

const requiredDobField = z
  .string()
  .nullable()
  .refine((val) => val !== null && val.trim().length > 0, {
    message: "form.required_dob",
  });

export const studentSignupSchema = z
  .object({
    ...commonStudentFields,
    dob: requiredDobField.refine(
      (val) => {
        if (!val) return false;

        const dob = dayjs(val, "YYYY-MM-DD", true);
        if (!dob.isValid()) return false;

        return dob.isSameOrBefore(dayjs().subtract(3, "year"), "day");
      },
      {
        message: "form.age_must_be_3",
      },
    ),
  })
  .refine((data) => data.password == data.confirm_password, {
    error: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export const parentChildStudentSignupSchema = z
  .object({
    ...commonStudentFields,
    dob: requiredDobField.refine(
      (val) => {
        if (!val) return false;

        const dob = dayjs(val, "YYYY-MM-DD", true);
        if (!dob.isValid()) return false;

        const age = dayjs().diff(dob, "year", true);
        return age >= 3 && age <= 25;
      },
      {
        message: "Child age must be between 3 and 25 years.",
      },
    ),
  })
  .refine((data) => data.password == data.confirm_password, {
    error: "form.passwords_do_not_match",
    path: ["confirm_password"],
  });

export type StudentSignupFormType = z.input<typeof studentSignupSchema>;
