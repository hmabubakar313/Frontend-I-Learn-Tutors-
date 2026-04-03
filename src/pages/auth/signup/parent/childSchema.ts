import dayjs from "dayjs";
import z from "zod";
import {
  requiredCountrySchema,
  requiredPhoneDataSchema,
  requiredUsernameSchema,
} from "@/components/new/Form/commonSchema";

/**
 * Schema for adding a child student to parent draft
 */
export const addChildToDraftSchema = z.object({
  username: requiredUsernameSchema,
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

        return dob.isSameOrBefore(dayjs().subtract(3, "year"), "day");
      },
      {
        message: "form.child_age_must_be_at_least_3",
      },
    ),
  stage: z
    .object({
      value: z.string().min(1, "form.required_keystage"),
      label: z.string().min(1, "form.required_keystage"),
    })
    .refine((data) => data !== undefined && data.value, {
      message: "form.required_keystage",
    }),
  gender: z
    .object({
      label: z.string().min(1, "form.required_gender"),
      value: z.string().min(1, "form.required_gender"),
    })
    .refine((val) => val !== undefined && val.value, {
      message: "form.required_gender",
    }),
  country: requiredCountrySchema,
  phoneData: requiredPhoneDataSchema,
  accessibility_needs: z.array(z.string()).optional().default([]),
  learning_preferences: z.array(z.string()).optional().default([]),
  // Optional: for managed accounts, leave email/password blank
  email: z.string().email("form.invalid_email").optional().or(z.literal("")),
  password: z.string().optional().or(z.literal("")),
  // Files: optional, converted to base64 before sending
  government_id: z
    .instanceof(File)
    .nullable()
    .optional(),
  profile_picture: z
    .instanceof(File)
    .nullable()
    .optional(),
});

export type AddChildToDraftSchemaType = z.infer<typeof addChildToDraftSchema>;
