import z from "zod";

export const signupSchema = z
  .object({
    user_type: z.enum(["student", "tutor", "parent"], {
      message: "User type is required",
    }),
    name: z
      .string()
      .min(1, "Full name is required")
      .max(100, "Full name is too long"),
    dob: z.string().min(1, "Date of Birth is required"),
    stage: z
      .object({
        value: z.string().min(1, "Keystage is required"),
        label: z.string().min(1, "Keystage is required"),
      })
      .refine(
        (data) => data.value !== "" && data.label !== "",
        "Keystage is required",
      ),
    schoolName: z.string().min(1, "School name is required"),
    otherCountry: z.string().optional(),
    accessibilityNeed: z
      .enum(["BSL", "BRAILLE", "DYSLEXIA_FONT", "AUTISM_FRIENDLY"])
      .nullable()
      .refine((val) => val !== null, {
        message: "Select an accessibility need",
      }),
    learningPreferences: z
      .enum(["VISUAL", "AUDITORY", "KINESTHETIC"])
      .nullable()
      .refine((val) => val !== null, {
        message: "Select a learning preference",
      }),
    email: z.email("Invalid email address"),
    username: z
      .string()
      .min(3, "Username must be at least 3 characters long")
      .max(30, "Username must be at most 30 characters long"),
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password == data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupFormType = z.infer<typeof signupSchema>;
