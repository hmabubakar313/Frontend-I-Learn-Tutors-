export type UserRole = "student" | "tutor" | "parent" | "admin";

export interface OTPDTO {
  email: string;
  message: string;
  success: boolean;
}
