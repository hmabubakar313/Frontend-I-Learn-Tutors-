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
    schoolName: z.string().min(1, "form.required_school_name"),
    accessibilityNeed: z
      .enum(["BSL", "BRAILLE", "DYSLEXIA_FONT", "AUTISM_FRIENDLY"])
      .nullable()
      .refine((val) => val !== null, {
        message: "form.required_accessibility_needs",
      }),
    learningPreferences: z
      .enum(["VISUAL", "AUDITORY", "KINESTHETIC"])
      .nullable()
      .refine((val) => val !== null, {
        message: "form.required_learning_preferences",
      }),
    email: z.email("form.invalid_email").min(1, "form.required_email"),
    username: z
      .string()
      .min(3, "form.username_too_short")
      .max(30, "form.username_too_long"),
    password: z.string().min(8, "form.password_too_short"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "form.passwords_do_not_match",
    path: ["confirmPassword"],
  });

export type SignupFormType = z.infer<typeof signupSchema>;
