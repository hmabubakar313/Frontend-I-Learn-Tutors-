export const validateBasicInfo = (formData) => {
  const errors = {};

  if (!formData.firstName.trim()) {
    errors.firstName = "First name is required";
  }

  if (!formData.lastName.trim()) {
    errors.lastName = "Last name is required";
  }

  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = "Email is invalid";
  }

  if (!formData.country.trim()) {
    errors.country = "Country is required";
  }

  return errors;
};

export const validateUserType = (formData) => {
  const errors = {};

  if (!formData.userType) {
    errors.userType = "Please select your role";
  }

  if (formData.userType === "student") {
    if (!formData.gradeLevel) {
      errors.gradeLevel = "Grade level is required";
    }
    if (formData.subjectsOfInterest.length === 0) {
      errors.subjectsOfInterest = "Please select at least one subject";
    }
  }

  if (formData.userType === "tutor") {
    if (formData.teachingSubjects.length === 0) {
      errors.teachingSubjects = "Please select subjects you can teach";
    }
    if (!formData.experienceLevel) {
      errors.experienceLevel = "Experience level is required";
    }
  }

  return errors;
};

export const validateAllSteps = (formData) => {
  return {
    ...validateBasicInfo(formData),
    ...validateUserType(formData),
  };
};
