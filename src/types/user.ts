export type UserRole = "student" | "tutor" | "parent" | "admin";

export interface OTPDTO {
  email: string;
  message: string;
  success: boolean;
}

export interface UserDTO {
  id: string;
  name: string;
  email: string;
  userType: string;
  user_type: string;
  status: string;
  subjects: [];
  key_stages: [];
  verified: boolean;
  created_at: Date;
  password_is_temporary: boolean;
  verification_status?: string;
}
