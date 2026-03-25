import dayjs from "dayjs";
import z from "zod";
import {
  requiredCountrySchema,
  requiredEmailSchema,
  requiredPhoneDataSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";
import { passwordSchema } from "../../password.schema";

export const studentSignupSchema = z
  .object({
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
    dob: z
      .string()
      .nullable()
      .refine((val) => val !== null && val.trim().length > 0, {
        message: "form.required_dob",
      })
      .refine(
        (val) => {
          if (!val) return false;

          const dob = dayjs(val, "YYYY-MM-DD", true);
          if (!dob.isValid()) return false;

          return dob.isSameOrBefore(dayjs().subtract(16, "year"), "day");
        },
        {
          message: "form.age_must_be_16",
        },
      ),
    country: requiredCountrySchema,
    phoneData: requiredPhoneDataSchema,
    isOtpVerified: z.boolean().optional(),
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
    email: requiredEmailSchema,
    password: passwordSchema,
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

export type StudentSignupFormType = z.input<typeof studentSignupSchema>;
