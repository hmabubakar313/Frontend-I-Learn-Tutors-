import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import { z } from "zod";

export const requiredUsernameSchema = z
  .string()
  .trim()
  .min(1, "form.required_full_name")
  .max(30, "form.username_too_long");

export const requiredEmailSchema = z
  .email("form.invalid_email")
  .min(1, "form.required_email");

export const dobSchema = z
  .string()
  .nullable()
  .refine((val) => val !== null && val.trim().length > 0, {
    message: "form.required_dob",
  });

export const requiredPhoneDataSchema = z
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
  );

export const requiredCountrySchema = z
  .object({
    value: z.string().min(1, "form.required_country"),
    label: z.string().min(1, "form.required_country"),
  })
  .optional()
  .refine((val) => val !== null && val !== undefined, {
    error: "form.required_country",
  });
