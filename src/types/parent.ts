// Phone data structure shared across signup forms
export interface PhoneData {
  dirtyPhoneNumber: string;
  rawPhoneNumber: number;
  countryData: {
    name: string;
    dialCode: string;
    countryCode: string;
    format: string;
  };
}

// Country/Stage/Gender select option structure
export interface SelectOption {
  value: string;
  label: string;
}

// File upload structure for base64 payload
export interface FileUpload {
  filename: string;
  content_base64: string;
}

// ============ DRAFT MANAGEMENT DTOs ============

// Existing student linked to draft
export interface DraftExistingStudent {
  student_id: string;
  user_id: string;
  username: string;
  email: string;
  dob: string;
  stage: SelectOption;
  gender: SelectOption;
  is_managed_account: boolean;
}

// Parent draft start/resume payload
export interface StartParentDraftRequest {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  country: SelectOption;
  phoneData: PhoneData;
  isOtpVerified: boolean;
}

// Parent draft start response
export interface StartParentDraftResponse {
  success: boolean;
  draft_id: string;
  message: string; // "Draft registration started" | "Existing draft resumed"
  existing_students: DraftExistingStudent[];
  resumed: boolean;
}

// Get draft by email response
export interface GetDraftByEmailResponse {
  success: boolean;
  has_draft: boolean;
  draft_id?: string;
  email?: string;
  username?: string;
  country?: SelectOption;
  existing_students?: DraftExistingStudent[];
  created_at?: string;
  message?: string;
}

// ============ CHILD STUDENT REGISTRATION DTOs ============

// Add student to draft payload
export interface AddChildToDraftRequest {
  username: string;
  dob: string;
  stage: SelectOption;
  gender: SelectOption;
  country: SelectOption;
  phoneData: PhoneData;
  accessibility_needs?: string[];
  learning_preferences?: string[];
  email?: string; // Optional for managed accounts
  password?: string; // Optional for managed accounts
  government_id?: FileUpload;
  profile_picture?: FileUpload;
}

// Managed credentials returned from child registration
export interface ManagedCredentials {
  email: string;
  password: string;
  note: string;
}

// Student registered and linked response
export interface AddChildToDraftResponse {
  success: boolean;
  message: string;
  student: {
    student_id: string;
    user_id: string;
    username: string;
    email: string;
    stage: SelectOption;
    trial_ends: string;
    is_managed_account: boolean;
  };
  managed_credentials?: ManagedCredentials;
}

// ============ COMPLETION DTOs ============

// Complete parent draft payload
export interface CompleteParentDraftRequest {
  parent_role: "father" | "mother" | "guardian" | "other";
  government_id: FileUpload;
  supporting_document: FileUpload;
  confirm_legal_parent_or_guardian: boolean;
}

// Parent user from completion response
export interface ParentUser {
  id: string;
  username: string;
  email: string;
  user_type: "parent";
  parent_role: "father" | "mother" | "guardian" | "other";
  account_status: string;
  created_at: string;
  parent_id: string;
  linked_students_count: number;
}

// Complete parent draft response
export interface CompleteParentDraftResponse {
  success: boolean;
  message: string;
  user: ParentUser;
  user_id: string;
  parent_id: string;
  linked_students: string[];
}

// ============ LEGACY SINGLE-STEP REGISTRATION ============

// Legacy parent register payload (no children draft flow)
export interface ParentRegisterRequest {
  username: string;
  email: string;
  password: string;
  confirm_password: string;
  parent_role: "father" | "mother" | "guardian" | "other";
  country: SelectOption;
  phoneData: PhoneData;
  isOtpVerified: boolean;
  government_id: FileUpload;
  supporting_document: FileUpload;
  confirm_legal_parent_or_guardian: boolean;
  link_existing_student?: boolean;
  existing_student_email?: string | null;
}

// Legacy parent register response
export interface ParentRegisterResponse {
  success: boolean;
  message: string;
  user: ParentUser;
  parent_id: string;
}

// ============ STUDENT LINKING DTOs ============

// Link existing student payload
export interface LinkStudentRequest {
  parent_id: string;
  student_email: string;
}

// Link student response
export interface LinkStudentResponse {
  success: boolean;
  message: string;
  link_request_id: string;
}

export interface CheckUserExistsResponse {
  success: boolean;
  exists: boolean;
  email: string;
  user_type?: string;
  message?: string;
}

// Verify link response
export interface VerifyLinkResponse {
  success: boolean;
  message: string;
  parent_id: string;
  student_id: string;
  student_name: string;
  parent_name: string;
}

// Get linked students response
export interface LinkedStudent {
  student_id: string;
  user_id: string;
  name: string;
  email: string;
  stage: SelectOption;
  created_at: string;
}

export interface GetLinkedStudentsResponse {
  success: boolean;
  parent_id: string;
  students: LinkedStudent[];
  total: number;
}

export interface ParentDashboardStudentStatus {
  student_id: string;
  user_id: string;
  name: string;
  email: string;
  stage: SelectOption;
  gender: SelectOption;
  account_status: string;
  subscription_status: string;
  subscription_tier: string;
  trial_ends: string;
  trial_expired: boolean;
  phone_verified: boolean;
  student_profile_status: string;
  is_managed_account: boolean;
  created_at: string;
}

export interface ParentDashboardStudentsSummary {
  total_linked: number;
  active_accounts: number;
  trial_accounts: number;
  expired_trials: number;
  managed_accounts: number;
}

export interface GetParentStudentsDashboardStatusResponse {
  success: boolean;
  parent_id: string;
  students: ParentDashboardStudentStatus[];
  summary: ParentDashboardStudentsSummary;
}

// Unlink student response
export interface UnlinkStudentResponse {
  success: boolean;
  message: string;
  parent_id: string;
  student_id: string;
}

// ============ ERROR HANDLING ============

export interface ApiError {
  detail?: string | { message?: string; [key: string]: any };
  message?: string;
  status?: number;
  [key: string]: any;
}
