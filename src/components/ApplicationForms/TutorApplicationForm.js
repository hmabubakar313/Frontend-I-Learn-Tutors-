import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { countriesList, keyStages } from "../../lib/common-utils";
import api from "../../services/api";

const LOGO = "/ilearn-tutors-logo.png"; // or '/ilearn-tutors-logo.png' if you prefer

const StepIndicator = ({ step }) => (
  <div className="flex items-center justify-center mb-8">
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
        step === 1 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      1
    </div>
    <div
      className={`h-1 w-8 ${step > 1 ? "bg-blue-600" : "bg-gray-300"}`}
    ></div>
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
        step === 2 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      2
    </div>
    <div
      className={`h-1 w-8 ${step > 2 ? "bg-blue-600" : "bg-gray-300"}`}
    ></div>
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
        step === 3 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      3
    </div>
    <div
      className={`h-1 w-8 ${step > 3 ? "bg-blue-600" : "bg-gray-300"}`}
    ></div>
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${
        step === 4 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      4
    </div>
  </div>
);

const TutorApplicationForm = () => {
  const [step, setStep] = useState(1);
  const { user } = useUser();
  const [form, setForm] = useState({
    // Personal Info
    name: "",
    city: "",
    country: "",
    otherCountry: "",
    phone: "",
    dob: "",

    // Tutor Qualifications
    qualifications: "",
    experience: "",
    availability: "",
    gradeLevel: "",
    experienceLevel: "beginner",

    // Documents
    selfie: null,
    idCard: null,
    cv: null,

    // References
    references: [
      { name: "", email: "", phone: "", relationship: "", organization: "" },
      { name: "", email: "", phone: "", relationship: "", organization: "" },
    ],

    // Additional notes
    notes: "",
  });

  const [showTerms, setShowTerms] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [documentPreviews, setDocumentPreviews] = useState({
    selfie: null,
    idCard: null,
    cv: null,
  });

  // Populate form if user exists in waiting list
  // useEffect(() => {
  //   const getWaitingListUser = async () => {
  //     try {
  //       const waitingListUser = await api.waitingList.getWaitingListUser();

  //       if (waitingListUser && waitingListUser.profile) {
  //         const p = waitingListUser.profile.personalInfo;
  //         const g = waitingListUser.profile.userClassification;
  //         const t = waitingListUser.profile.tutorInfo;

  //         setForm((prev) => ({
  //           ...prev,
  //           name: (p.firstName || "") + (p.lastName ? " " + p.lastName : ""),
  //           city: p.city || "",
  //           country: p.country || "",
  //           phone: p.phone || "",
  //           dob: p.dateOfBirth ? p.dateOfBirth.substring(0, 10) : "",
  //           gradeLevel: g.gradeLevel || "",
  //           experienceLevel: g.experienceLevel || "beginner",
  //           qualifications: t?.qualifications || "",
  //           availability: t?.availableHours || "",
  //         }));
  //       }
  //     } catch (error) {
  //       console.error("Error fetching waiting list user:", error);
  //     }
  //   };
  //   getWaitingListUser();
  // }, []);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files?.[0]) {
      const file = files[0];
      setForm((prev) => ({ ...prev, [name]: file }));

      // Create preview for images
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setDocumentPreviews((prev) => ({
            ...prev,
            [name]: { type: "image", url: e.target.result, name: file.name },
          }));
        };
        reader.readAsDataURL(file);
      } else {
        // For non-image files, just show file info
        setDocumentPreviews((prev) => ({
          ...prev,
          [name]: { type: "file", name: file.name, size: file.size },
        }));
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleReferenceChange = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      references: prev.references.map((ref, i) =>
        i === index ? { ...ref, [field]: value } : ref,
      ),
    }));
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handleBack = (e) => {
    e.preventDefault();
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const validateStep = () => {
    switch (step) {
      case 1:
        return form.name && form.city && form.country && form.phone && form.dob;
      case 2:
        return (
          form.qualifications &&
          form.qualifications.length >= 10 &&
          form.experience &&
          form.experience.length >= 10 &&
          form.availability &&
          form.gradeLevel
        );
      case 3:
        return form.selfie && form.idCard && form.cv;
      case 4:
        return form.references.every(
          (ref) =>
            ref.name &&
            ref.email &&
            ref.relationship &&
            ref.organization &&
            ref.organization.length >= 2 &&
            (!ref.phone || ref.phone.length >= 10),
        );
      default:
        return true;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Get email and Clerk user id
    const email =
      typeof user?.primaryEmailAddress === "object" &&
      user?.primaryEmailAddress?.emailAddress
        ? user.primaryEmailAddress.emailAddress
        : user?.primaryEmailAddress || "";
    const clerk_user_id = user?.id || "";

    // Helper to encode file to base64
    const encodeFile = (file) => {
      return new Promise((resolve, reject) => {
        if (!file) return resolve(null);
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result.split(",")[1];
          resolve({
            filename: file.name,
            file_data: base64,
            file_type: file.type,
            file_size: file.size,
          });
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    };

    try {
      const selfieEncoded = await encodeFile(form.selfie);
      const cvEncoded = await encodeFile(form.cv);
      // Note: idCard is not in the API schema, but keeping for completeness

      // Split name into first and last
      let firstName = "",
        lastName = "";
      if (form.name) {
        const parts = form.name.trim().split(" ");
        firstName = parts[0];
        lastName = parts.slice(1).join(" ");
      }

      // Filter out empty references and ensure required fields
      const validReferences = form.references
        .filter(
          (ref) =>
            ref.name &&
            ref.email &&
            ref.relationship &&
            ref.organization &&
            ref.organization.length >= 2,
        )
        .map((ref) => ({
          ...ref,
          phone: ref.phone || "0000000000", // Provide default if empty
        }));

      // Compose API payload
      const payload = {
        user_type: "tutor",
        clerk_user_id,
        selfie: selfieEncoded,
        cv: cvEncoded,
        references: validReferences,
        tutor_qualifications: {
          qualifications: form.qualifications,
          experience: form.experience,
          availability: form.availability,
        },
        personal_info: {
          firstName,
          lastName,
          email,
          phone: form.phone,
          country: form.country === "Other" ? form.otherCountry : form.country,
          city: form.city,
          dateOfBirth: form.dob ? new Date(form.dob).toISOString() : "",
        },
        user_classification: {
          userType: "tutor",
          gradeLevel: form.gradeLevel,
          experienceLevel: form.experienceLevel,
        },
        notes: form.notes || "",
      };

      console.log("Payload for submission:", payload);
      await api.verification.submitVerification(payload);
      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      setSubmitting(false);
      console.error("Submission error:", err);
      alert("Submission failed. Please try again.");
    }
  };

  const experienceLevels = [
    { value: "beginner", label: "Beginner (0-1 years)" },
    { value: "intermediate", label: "Intermediate (2-5 years)" },
    { value: "experienced", label: "Experienced (5+ years)" },
  ];

  const relationshipTypes = [
    "Former Student",
    "Colleague",
    "Supervisor",
    "Academic Advisor",
    "Principal/Head Teacher",
    "Department Head",
    "Mentor",
    "Other",
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 to-blue-200 py-8 px-2">
      <div className="flex flex-col items-center mb-6">
        <img
          src={LOGO}
          alt="iLearn Tutors Logo"
          className="w-24 h-24 mb-2 drop-shadow-xl"
        />
        <h1 className="text-3xl font-extrabold text-purple-700 mb-1 tracking-tight">
          Tutor Application
        </h1>
        <p className="text-gray-600 text-lg text-center">
          Join our team of expert tutors and inspire students!
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-2xl">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12">
            <img
              src={LOGO}
              alt="iLearn Tutors Logo"
              className="w-20 h-20 mb-4"
            />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Application Received!
            </h2>
            <p className="text-gray-700 text-center mb-4">
              Thank you for applying to become a tutor. Your application has
              been received and is under review.
              <br />
              You will receive approval notification within 2-3 business days.
            </p>
            <div className="text-purple-700 font-semibold">
              Team iLearn Tutors
            </div>
          </div>
        ) : (
          <form onSubmit={step === 4 ? handleSubmit : handleNext}>
            <StepIndicator step={step} />

            {/* Step 1: Personal Information */}
            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Personal Information
                </h2>

                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                      placeholder="Your city"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="country"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Country *
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    >
                      <option value="">Select country</option>
                      {countriesList.map((country) => (
                        <option key={country} value={country}>
                          {country}
                        </option>
                      ))}
                    </select>
                    {form.country === "Other" && (
                      <input
                        type="text"
                        name="otherCountry"
                        value={form.otherCountry}
                        onChange={handleChange}
                        required
                        className="w-full mt-2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        placeholder="Please specify your country"
                      />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="dob"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dob"
                      value={form.dob}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!validateStep()}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors shadow-md"
                >
                  Next: Qualifications & Experience
                </button>
              </div>
            )}

            {/* Step 2: Qualifications & Experience */}
            {step === 2 && (
              <div className="space-y-5">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Teaching Qualifications & Experience
                </h2>

                <div>
                  <label
                    htmlFor="educational-qualifications"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Educational Qualifications *
                  </label>
                  <textarea
                    name="qualifications"
                    value={form.qualifications}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
                    placeholder="Please list your degrees, certifications, and relevant educational background (minimum 10 characters)..."
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {form.qualifications.length}/10 characters minimum
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="teaching-experience"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Teaching Experience *
                  </label>
                  <textarea
                    name="experience"
                    value={form.experience}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
                    placeholder="Describe your teaching experience, subjects taught, age groups, etc (minimum 10 characters)..."
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {form.experience.length}/10 characters minimum
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="grade-level"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Preferred Grade Level *
                    </label>
                    <select
                      name="gradeLevel"
                      value={form.gradeLevel}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    >
                      <option value="">Select grade level</option>
                      {keyStages.map((ks) => (
                        <option key={ks.value} value={ks.value}>
                          {ks.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="experience-level"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Experience Level
                    </label>
                    <select
                      name="experienceLevel"
                      value={form.experienceLevel}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                    >
                      {experienceLevels.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="availablility"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Availability *
                  </label>
                  <textarea
                    name="availability"
                    value={form.availability}
                    onChange={handleChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
                    placeholder="Please describe your availability (days, times, hours per week, etc.)"
                  />
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg shadow transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!validateStep()}
                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors"
                  >
                    Next: Upload Documents
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Document Upload */}
            {step === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Document Upload
                </h2>

                <div className="grid grid-cols-1 gap-6">
                  <div>
                    <label
                      htmlFor="selfie-photo"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Selfie Photo *
                      <span className="text-sm text-gray-500 font-normal ml-2">
                        (Clear photo of your face, max 5MB)
                      </span>
                    </label>
                    <input
                      type="file"
                      name="selfie"
                      accept="image/*"
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
                    />
                    {documentPreviews.selfie && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg border">
                        {documentPreviews.selfie.type === "image" ? (
                          <div>
                            <img
                              src={documentPreviews.selfie.url}
                              alt="Selfie preview"
                              className="w-32 h-32 object-cover rounded-lg mx-auto"
                            />
                            <p className="text-sm text-gray-600 text-center mt-2">
                              {documentPreviews.selfie.name}
                            </p>
                          </div>
                        ) : (
                          <p className="text-sm text-gray-600">
                            {documentPreviews.selfie.name}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="government-id-card"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      Government ID Card *
                      <span className="text-sm text-gray-500 font-normal ml-2">
                        (jpg, png, pdf, max 5MB)
                      </span>
                    </label>
                    <input
                      type="file"
                      name="idCard"
                      accept="image/*,application/pdf"
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
                    />
                    {documentPreviews.idCard && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg border">
                        {documentPreviews.idCard.type === "image" ? (
                          <div>
                            <img
                              src={documentPreviews.idCard.url}
                              alt="ID Card preview"
                              className="w-48 h-32 object-cover rounded-lg mx-auto"
                            />
                            <p className="text-sm text-gray-600 text-center mt-2">
                              {documentPreviews.idCard.name}
                            </p>
                          </div>
                        ) : (
                          <div className="flex items-center">
                            <div className="bg-red-100 p-2 rounded mr-3">
                              <svg
                                className="w-6 h-6 text-red-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                                ></path>
                              </svg>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {documentPreviews.idCard.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {(
                                  documentPreviews.idCard.size /
                                  1024 /
                                  1024
                                ).toFixed(2)}{" "}
                                MB
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="resume"
                      className="block text-gray-700 font-semibold mb-2"
                    >
                      CV/Resume *
                      <span className="text-sm text-gray-500 font-normal ml-2">
                        (pdf, doc, docx, max 10MB)
                      </span>
                    </label>
                    <input
                      type="file"
                      name="cv"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200"
                    />
                    {documentPreviews.cv && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <div className="bg-blue-100 p-2 rounded mr-3">
                            <svg
                              className="w-6 h-6 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              ></path>
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {documentPreviews.cv.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {(documentPreviews.cv.size / 1024 / 1024).toFixed(
                                2,
                              )}{" "}
                              MB
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> All documents will be reviewed by our
                    team. Please ensure they are clear, readable, and authentic.
                  </p>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg shadow transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={!validateStep()}
                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors"
                  >
                    Next: Add References
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: References */}
            {step === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Professional References
                </h2>
                <p className="text-gray-600 mb-6">
                  Please provide at least 2 professional references who can
                  vouch for your teaching abilities.
                </p>

                {form.references.map((reference, index) => (
                  <div
                    key={index}
                    className="p-6 border-2 border-gray-200 rounded-lg bg-gray-50"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                      Reference {index + 1}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="full-name"
                          className="block text-gray-700 font-semibold mb-1"
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={reference.name}
                          onChange={(e) =>
                            handleReferenceChange(index, "name", e.target.value)
                          }
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                          placeholder="Reference full name"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-gray-700 font-semibold mb-1"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          value={reference.email}
                          onChange={(e) =>
                            handleReferenceChange(
                              index,
                              "email",
                              e.target.value,
                            )
                          }
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                          placeholder="reference@example.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-gray-700 font-semibold mb-1"
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          value={reference.phone}
                          onChange={(e) =>
                            handleReferenceChange(
                              index,
                              "phone",
                              e.target.value,
                            )
                          }
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                          placeholder="Phone number (10+ digits)"
                        />
                        {reference.phone && reference.phone.length < 10 && (
                          <p className="text-xs text-red-500 mt-1">
                            Phone must be at least 10 characters
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="relationship"
                          className="block text-gray-700 font-semibold mb-1"
                        >
                          Relationship *
                        </label>
                        <select
                          value={reference.relationship}
                          onChange={(e) =>
                            handleReferenceChange(
                              index,
                              "relationship",
                              e.target.value,
                            )
                          }
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        >
                          <option value="">Select relationship</option>
                          {relationshipTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label
                          htmlFor="organization"
                          className="block text-gray-700 font-semibold mb-1"
                        >
                          Organization *
                        </label>
                        <input
                          type="text"
                          value={reference.organization}
                          onChange={(e) =>
                            handleReferenceChange(
                              index,
                              "organization",
                              e.target.value,
                            )
                          }
                          required
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                          placeholder="School, institution, or company name (minimum 2 characters)"
                        />
                        {reference.organization &&
                          reference.organization.length < 2 && (
                            <p className="text-xs text-red-500 mt-1">
                              Organization must be at least 2 characters
                            </p>
                          )}
                      </div>
                    </div>
                  </div>
                ))}

                <div>
                  <label
                    htmlFor="additonal-notes"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Additional Notes
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
                    placeholder="Any additional information you'd like to share with us..."
                  />
                </div>

                <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-green-700">
                    <strong>Final Step:</strong> Review all your information and
                    submit your application. We'll contact your references as
                    part of our verification process.
                  </p>
                </div>

                <div className="flex justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg shadow transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    disabled={submitting || !validateStep()}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg shadow-md transition-colors"
                  >
                    Review & Submit Application
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>

      {/* Terms and Conditions Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900">
                Terms and Conditions
              </h3>
              <p className="text-gray-600 mt-1">
                Please read and accept our terms before submitting your
                application
              </p>
            </div>

            <div className="p-6 overflow-y-auto max-h-96">
              <div className="space-y-4 text-sm text-gray-700">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    1. Application Process
                  </h4>
                  <p>
                    By submitting this application, you agree that all
                    information provided is accurate and truthful. Any false
                    information may result in immediate disqualification.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    2. Background Verification
                  </h4>
                  <p>
                    We reserve the right to conduct background checks and verify
                    all information provided, including contacting your
                    references and previous employers.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    3. Document Requirements
                  </h4>
                  <p>
                    All uploaded documents must be authentic and belong to you.
                    Submitting fraudulent documents will result in permanent
                    disqualification.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    4. Privacy Policy
                  </h4>
                  <p>
                    Your personal information will be handled in accordance with
                    our privacy policy. We will not share your information with
                    third parties except for verification purposes.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    5. Application Review
                  </h4>
                  <p>
                    Application review may take 2-3 business days. We will
                    contact you via email regarding the status of your
                    application.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    6. Teaching Standards
                  </h4>
                  <p>
                    If accepted, you agree to maintain high teaching standards,
                    professional conduct, and adhere to our code of conduct at
                    all times.
                  </p>
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-red-900 mb-4">
                🚨 TUTOR CONTACT SHARING - STRICT PROHIBITION
              </h2>
              <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-6">
                <div className="bg-red-100 p-4 rounded-lg mb-4">
                  <h4 className="font-bold text-red-900 mb-2">
                    ⛔ ABSOLUTE PROHIBITION
                  </h4>
                  <p className="text-red-800 font-semibold">
                    Tutors are STRICTLY FORBIDDEN from sharing ANY contact
                    information with students, including:
                  </p>
                </div>
                <ul className="space-y-2 text-red-800 font-medium text-sm">
                  <li>
                    • <strong>NO PHONE NUMBERS</strong> to be shared with
                    students outside this app
                  </li>
                  <li>
                    • <strong>NO EMAIL ADDRESSES</strong> to be shared with
                    students outside this app
                  </li>
                  <li>
                    • <strong>NO SOCIAL MEDIA</strong> contacts to be shared
                    with students
                  </li>
                  <li>
                    • <strong>NO PERSONAL CONTACT</strong> details of any form
                  </li>
                  <li>
                    • <strong>NO EXTERNAL PLATFORMS</strong> (WhatsApp, Discord,
                    Telegram, etc.)
                  </li>
                </ul>
                <div className="mt-4 p-4 bg-red-600 text-white rounded text-center">
                  <p className="font-bold text-lg">
                    ⚠️ IMMEDIATE CONSEQUENCES ⚠️
                  </p>
                  <p className="text-sm mt-2">
                    Sharing ANY contact information will result in:
                  </p>
                  <p className="font-bold text-xl">
                    PERMANENT ACCOUNT SUSPENSION
                  </p>
                  <p className="text-sm mt-2">
                    • IMMEDIATE termination of all sessions
                  </p>
                  <p className="text-sm">• NO REFUND of any fees paid</p>
                  <p className="text-sm">• PERMANENT BAN from platform</p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-gray-200">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="termsAccepted"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="w-4 h-4 text-purple-600 bg-gray-100 border-gray-300 rounded focus:ring-purple-500 focus:ring-2"
                />
                <label
                  htmlFor="termsAccepted"
                  className="ml-2 text-sm text-gray-900"
                >
                  I have read and agree to the terms and conditions
                </label>
              </div>

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowTerms(false);
                    setTermsAccepted(false);
                  }}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!termsAccepted || submitting}
                  className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  {submitting ? (
                    <span className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Submitting...
                    </span>
                  ) : (
                    "Submit Application"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorApplicationForm;
