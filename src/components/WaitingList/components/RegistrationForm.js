"use client";

import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormTracking } from "../../../hooks/useFormTracking";
import api from "../../../services/api";
import { Button } from "../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import SuccessScreen from "./SuccessScreen";
import BasicInfoStep from "./steps/BasicInfoStep";
import LearningJourneyStep from "./steps/LearningJourneyStep";
import PlatformExperienceStep from "./steps/PlatformExperienceStep";
import PreferencesStep from "./steps/PreferencesStep";
import UserTypeStep from "./steps/UserTypeStep";

export default function RegistrationForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    // Basic Information
    firstName: "",
    lastName: "",
    email: location.state?.email || "", // Pre-fill email if available
    phone: "",
    country: "",
    city: "",
    dateOfBirth: "",

    // User Type
    userType: "",

    // Student Specific
    gradeLevel: "",
    subjectsOfInterest: [],
    learningStyle: [],
    hasDisability: false,
    disabilityType: [],
    accommodationsNeeded: "",
    previousTutoringExperience: false,

    // Tutor Specific
    teachingSubjects: [],
    experienceLevel: "",
    qualifications: "",
    teachingExperience: "",
    availableHours: "",
    hourlyRate: "",
    specializations: [],

    // Parent Specific
    numberOfChildren: "",
    childrenAges: "",
    childrenGrades: "",
    subjectsNeededHelp: [],
    childrenSpecialNeeds: "",

    // Platform Experience
    usedOtherPlatforms: false,
    platformsUsed: [],
    platformExperience: "",

    // Preferences & Recommendations
    preferredSessionType: [],
    communicationPreference: [],
    featuresWanted: [],
    recommendations: "",
    referralSource: "",
    socialMediaSource: "",
    otherSource: "",
    interestedPerks: [],

    // Additional fields
    learningGoals: [],
    expectations: [],
    additionalComments: "",
  });

  const totalSteps = 5;

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const validateStep = () => {
    const stepErrors = {};

    if (currentStep === 1) {
      if (!formData.firstName.trim())
        stepErrors.firstName = "First name is required.";
      if (!formData.lastName.trim())
        stepErrors.lastName = "Last name is required.";
      if (!formData.email.trim()) stepErrors.email = "Email is required.";
      if (!formData.country.trim()) stepErrors.country = "Country is required.";
      if (!formData.dateOfBirth.trim())
        stepErrors.dob = "Date of Birth is required.";
    }

    if (currentStep === 2) {
      if (!formData.userType) stepErrors.userType = "User type is required.";
      if (formData.userType === "student") {
        if (!formData.gradeLevel)
          stepErrors.gradeLevel = "Grade level is required.";
        if (formData.subjectsOfInterest.length === 0)
          stepErrors.subjectsOfInterest =
            "At least one subject of interest is required.";
      } else if (formData.userType === "tutor") {
        if (formData.teachingSubjects.length === 0)
          stepErrors.teachingSubjects =
            "At least one teaching subject is required.";
        if (!formData.experienceLevel)
          stepErrors.experienceLevel = "Experience level is required.";
        if (!formData.qualifications.trim())
          stepErrors.qualifications = "Qualifications are required.";
      } else if (formData.userType === "parent") {
        if (!formData.childrenGrades)
          stepErrors.childrenGrades = "Children's grades are required.";
      }
    }
    if (currentStep === 3) {
      if (formData.preferredSessionType.length === 0)
        stepErrors.preferredSessionType =
          "At least one preferred session type is required.";
    }

    if (currentStep === 4) {
      if (!formData.referralSource.trim())
        stepErrors.referralSource = "Source is required.";

      if (
        formData.referralSource === "social-media" &&
        !formData.socialMediaSource.trim()
      )
        stepErrors.socialMediaSource = "Social media source is required.";
      if (formData.referralSource === "other" && !formData.otherSource.trim())
        stepErrors.otherSource = "Other source is required.";
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0; // valid if no errors
  };

  const handleArrayToggle = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const { getFormMetrics } = useFormTracking();

  const handleSubmit = async () => {
    const formMetrics = getFormMetrics();

    const completeFormData = {
      // Personal Information
      personalInfo: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        country: formData.country,
        city: formData.city,
        dateOfBirth: formData.dateOfBirth,
      },

      // User Classification
      userClassification: {
        userType: formData.userType,
        gradeLevel: formData.gradeLevel,
        experienceLevel: formData.experienceLevel,
      },

      // Learning Preferences
      learningPreferences: {
        subjectsOfInterest: formData.subjectsOfInterest,
        learningStyle: formData.learningStyle,
        preferredSessionType: formData.preferredSessionType,
        communicationPreference: formData.communicationPreference,
        learningGoals: formData.learningGoals || [],
      },

      // Accessibility & Special Needs
      accessibility: {
        hasDisability: formData.hasDisability,
        disabilityType: formData.disabilityType,
        accommodationsNeeded: formData.accommodationsNeeded,
        childrenSpecialNeeds: formData.childrenSpecialNeeds,
      },

      // Tutor Specific Data
      tutorInfo:
        formData.userType === "tutor"
          ? {
              teachingSubjects: formData.teachingSubjects,
              qualifications: formData.qualifications,
              availableHours: formData.availableHours,
              hourlyRate: formData.hourlyRate,
              specializations: formData.specializations,
            }
          : null,

      // Parent Specific Data
      parentInfo:
        formData.userType === "parent"
          ? {
              numberOfChildren: formData.numberOfChildren,
              childrenAges: formData.childrenAges,
              childrenGrades: formData.childrenGrades,
              subjectsNeededHelp: formData.subjectsNeededHelp,
            }
          : null,

      // Platform Experience
      platformExperience: {
        usedOtherPlatforms: formData.usedOtherPlatforms,
        platformsUsed: formData.platformsUsed,
        platformExperience: formData.platformExperience,
        expectations: formData.expectations || [],
      },

      // Preferences & Feedback
      preferences: {
        featuresWanted: formData.featuresWanted,
        interestedPerks: formData.interestedPerks,
        referralSource: formData.referralSource,
        recommendations: formData.recommendations,
        additionalComments: formData.additionalComments,
      },

      // Form Metadata
      metadata: {
        submissionTimestamp: new Date().toISOString(),
        formVersion: "2.0",
        ...formMetrics,
      },

      userType: formData?.userType,
    };

    try {
      const response = await api.waitingList.submitProfile(completeFormData);

      if (response.status === 200) {
        toast.success("You’ve been added to the waiting list!");
        setIsSubmitted(true);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error(
        "Submission failed. Please check your network and try again.",
      );
    }

    // Here you would send to your backend
    setIsSubmitted(true);
  };

  const nextStep = () => {
    if (currentStep < totalSteps && validateStep()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isSubmitted) {
    return <SuccessScreen />;
  }

  const stepTitles = [
    "Basic Information",
    "Tell Us About Yourself",
    "Your Learning Journey",
    "Platform Experience",
    "Preferences & Recommendations",
  ];

  const stepDescriptions = [
    "Let's start with some basic details about you",
    "Help us understand your role and needs",
    "Share your specific learning requirements",
    "Tell us about your experience with other platforms",
    "Help us build the perfect platform for you",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-center md:justify-between  mb-8">
          <Button
            variant="outline"
            onClick={() => {
              navigate("/waiting-list");
            }}
            className="md:flex hidden items-center bg-transparent"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          <div className="flex items-center flex-col">
            <img
              src="/ilearn-tutors-logo.png"
              alt="I Learn Tutors Logo"
              className="w-20 h-20 mr-4 bounce-slow"
            />
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Join I Learn Tutors
              </h1>
              <p className="text-sm text-gray-500">Waiting List Registration</p>
            </div>
          </div>
          <div className="w-24 hidden md:flex"></div>{" "}
          {/* Spacer for centering */}
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>
              Step {currentStep} of {totalSteps}
            </span>
            <span>
              {Math.round((currentStep / totalSteps) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-600 to-teal-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <Card className="w-full shadow-xl">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50">
            <CardTitle className="flex items-center text-xl">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
                {currentStep}
              </div>
              {stepTitles[currentStep - 1]}
            </CardTitle>
            <CardDescription className="text-base">
              {stepDescriptions[currentStep - 1]}
            </CardDescription>
          </CardHeader>

          <CardContent className="p-8">
            {currentStep === 1 && (
              <BasicInfoStep
                formData={formData}
                handleInputChange={handleInputChange}
                errors={errors}
              />
            )}

            {currentStep === 2 && (
              <UserTypeStep
                formData={formData}
                handleInputChange={handleInputChange}
                handleArrayToggle={handleArrayToggle}
                errors={errors}
              />
            )}

            {currentStep === 3 && (
              <LearningJourneyStep
                formData={formData}
                handleInputChange={handleInputChange}
                handleArrayToggle={handleArrayToggle}
                errors={errors}
              />
            )}

            {currentStep === 4 && (
              <PlatformExperienceStep
                formData={formData}
                handleInputChange={handleInputChange}
                handleArrayToggle={handleArrayToggle}
                errors={errors}
              />
            )}

            {currentStep === 5 && (
              <PreferencesStep
                formData={formData}
                handleInputChange={handleInputChange}
                handleArrayToggle={handleArrayToggle}
                errors={errors}
              />
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 bg-transparent"
              >
                Previous
              </Button>

              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 px-6"
                >
                  Next Step
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-6"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Join Waiting List
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
