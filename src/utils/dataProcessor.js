export const processFormDataForDatabase = (formData) => {
  return {
    // Basic Information
    first_name: formData.firstName,
    last_name: formData.lastName,
    email: formData.email,
    phone: formData.phone || null,
    country: formData.country,
    city: formData.city || null,
    date_of_birth: formData.dateOfBirth ? new Date(formData.dateOfBirth) : null,

    // User Classification
    user_type: formData.userType,

    // JSON fields for complex data
    subjects_of_interest:
      formData.subjectsOfInterest.length > 0
        ? formData.subjectsOfInterest
        : null,
    learning_style:
      formData.learningStyle.length > 0 ? formData.learningStyle : null,

    // Disability information
    disability_info: formData.hasDisability
      ? {
          has_disability: formData.hasDisability,
          disability_types: formData.disabilityType,
          accommodations_needed: formData.accommodationsNeeded,
        }
      : null,

    // Tutor specific data
    teaching_subjects:
      formData.teachingSubjects.length > 0 ? formData.teachingSubjects : null,
    experience_level: formData.experienceLevel || null,
    qualifications: formData.qualifications || null,
    available_hours: formData.availableHours || null,
    hourly_rate: formData.hourlyRate
      ? Number.parseFloat(formData.hourlyRate.replace("$", ""))
      : null,
    specializations:
      formData.specializations.length > 0 ? formData.specializations : null,

    // Parent specific data
    number_of_children: formData.numberOfChildren
      ? Number.parseInt(formData.numberOfChildren, 10)
      : null,
    children_info:
      formData.userType === "parent"
        ? {
            ages: formData.childrenAges,
            grades: formData.childrenGrades,
            subjects_needed: formData.subjectsNeededHelp,
            special_needs: formData.childrenSpecialNeeds,
          }
        : null,

    // Platform experience
    used_other_platforms: formData.usedOtherPlatforms,
    platforms_used:
      formData.platformsUsed.length > 0 ? formData.platformsUsed : null,
    platform_experience: formData.platformExperience || null,

    // Preferences
    preferred_session_types:
      formData.preferredSessionType.length > 0
        ? formData.preferredSessionType
        : null,
    communication_preferences:
      formData.communicationPreference.length > 0
        ? formData.communicationPreference
        : null,
    features_wanted:
      formData.featuresWanted.length > 0 ? formData.featuresWanted : null,
    recommendations: formData.recommendations || null,
    referral_source: formData.referralSource || null,
    interested_perks:
      formData.interestedPerks.length > 0 ? formData.interestedPerks : null,

    // Additional data
    additional_comments: formData.additionalComments || null,
    learning_goals:
      formData.learningGoals?.length > 0 ? formData.learningGoals : null,
    expectations:
      formData.expectations?.length > 0 ? formData.expectations : null,

    // Metadata
    waitlist_status: "pending",
    priority_score: calculatePriorityScore(formData),
    created_at: new Date(),
    updated_at: new Date(),
  };
};

const calculatePriorityScore = (formData) => {
  let score = 0;

  // Base score for completing registration
  score += 10;

  // Bonus for specific user types
  if (formData.userType === "tutor") score += 15;
  if (formData.userType === "student" && formData.hasDisability) score += 20;
  if (formData.userType === "parent") score += 10;

  // Bonus for detailed information
  if (formData.recommendations && formData.recommendations.length > 50)
    score += 5;
  if (formData.platformExperience && formData.platformExperience.length > 50)
    score += 5;

  // Bonus for referrals
  if (formData.referralSource === "friend-family") score += 10;

  return Math.min(score, 100); // Cap at 100
};

export const generateUserSummary = (formData) => {
  const summary = {
    name: `${formData.firstName} ${formData.lastName}`,
    role: formData.userType,
    location: `${formData.city ? `${formData.city}, ` : ""}${formData.country}`,
    primaryInterests: [],
    specialNeeds: formData.hasDisability,
    experienceLevel: formData.experienceLevel || "Not specified",
    platformExperience: formData.usedOtherPlatforms,
  };

  // Add primary interests based on user type
  if (formData.userType === "student") {
    summary.primaryInterests = formData.subjectsOfInterest.slice(0, 3);
  } else if (formData.userType === "tutor") {
    summary.primaryInterests = formData.teachingSubjects.slice(0, 3);
  } else if (formData.userType === "parent") {
    summary.primaryInterests = formData.subjectsNeededHelp.slice(0, 3);
  }

  return summary;
};
