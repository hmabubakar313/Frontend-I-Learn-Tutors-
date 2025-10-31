export interface WaitingListFormData {
  // Basic Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  dateOfBirth: string;

  // User Type
  userType: "student" | "tutor" | "parent" | "";

  // Student Specific
  gradeLevel: string;
  subjectsOfInterest: string[];
  learningStyle: string[];
  hasDisability: boolean;
  disabilityType: string[];
  accommodationsNeeded: string;
  previousTutoringExperience: boolean;

  // Tutor Specific
  teachingSubjects: string[];
  experienceLevel: string;
  qualifications: string;
  teachingExperience: string;
  availableHours: string;
  hourlyRate: string;
  specializations: string[];

  // Parent Specific
  numberOfChildren: string;
  childrenAges: string;
  childrenGrades: string;
  subjectsNeededHelp: string[];
  childrenSpecialNeeds: string;

  // Platform Experience
  usedOtherPlatforms: boolean;
  platformsUsed: string[];
  platformExperience: string;

  // Preferences & Recommendations
  preferredSessionType: string[];
  communicationPreference: string[];
  featuresWanted: string[];
  recommendations: string;
  referralSource: string;

  // Perks Interest
  interestedPerks: string[];
}

// Database schema suggestion
export interface DatabaseSchema {
  users: {
    id: string;
    created_at: Date;
    updated_at: Date;

    // Basic Info
    first_name: string;
    last_name: string;
    email: string;
    phone?: string;
    country: string;
    city?: string;
    date_of_birth?: Date;

    // User Classification
    user_type: "student" | "tutor" | "parent";

    // JSON fields for complex data
    subjects_of_interest?: string[]; // JSON
    learning_style?: string[]; // JSON
    disability_info?: {
      has_disability: boolean;
      disability_types: string[];
      accommodations_needed: string;
    }; // JSON

    // Tutor specific
    teaching_subjects?: string[]; // JSON
    experience_level?: string;
    qualifications?: string;
    available_hours?: string;
    hourly_rate?: number;
    specializations?: string[]; // JSON

    // Parent specific
    number_of_children?: number;
    children_info?: {
      ages: string;
      grades: string;
      subjects_needed: string[];
      special_needs: string;
    }; // JSON

    // Platform experience
    used_other_platforms: boolean;
    platforms_used?: string[]; // JSON
    platform_experience?: string;

    // Preferences
    preferred_session_types?: string[]; // JSON
    communication_preferences?: string[]; // JSON
    features_wanted?: string[]; // JSON
    recommendations?: string;
    referral_source?: string;
    interested_perks?: string[]; // JSON

    // Status
    waitlist_status: "pending" | "approved" | "contacted";
    priority_score?: number;
  };
}
