import { type CountryCode, isValidPhoneNumber } from "libphonenumber-js";
import { z } from "zod";

export const requiredUsernameSchema = z
  .string()
  .min(5, "form.username_too_short")
  .max(30, "form.username_too_long");

export const requiredEmailSchema = z
  .email("form.invalid_email")
  .min(1, "form.required_email");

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
      message: "form.invalid_phone_number",
    },
  );

export const requiredCountrySchema = z
  .object({
    value: z.string().min(1, "form.required_country"),
    label: z.string().min(1, "form.required_country"),
  })
  .optional()
  .refine((val) => val !== null && val !== undefined, {
    message: "form.required_country",
  });
