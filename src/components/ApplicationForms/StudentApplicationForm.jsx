import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { countries } from "../../data/countries";
import { keyStages } from "../../lib/common-utils";
import api from "../../services/api";

const LOGO = "/main_logo.png"; // or '/ilearn-tutors-logo.png' if you prefer

const StepIndicator = ({ step }) => (
  <div className="flex items-center justify-center mb-8">
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg ${
        step === 1 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      1
    </div>
    <div
      className={`h-1 w-12 ${step > 1 ? "bg-blue-600" : "bg-gray-300"}`}
    ></div>
    <div
      className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-lg ${
        step === 2 ? "bg-blue-600" : "bg-gray-300"
      }`}
    >
      2
    </div>
  </div>
);

const StudentApplicationForm = () => {
  const [step, setStep] = useState(1);
  const { user } = useUser();
  const [form, setForm] = useState({
    name: "",
    stage: "",
    city: "",
    country: "",
    otherCountry: "",
    phone: "",
    dob: "",
    selfie: null,
    idCard: null,
  });

  // Populate form if user exists in waiting list
  // useEffect(() => {
  //   const getWaitingListUser = async () => {
  //     const waitingListUser = await api.waitingList.getWaitingListUser();

  //     if (waitingListUser?.profile) {
  //       const p = waitingListUser.profile.personalInfo;
  //       const g = waitingListUser.profile.userClassification;
  //       setForm((prev) => ({
  //         ...prev,
  //         name: (p.firstName || "") + (p.lastName ? ` ${p.lastName}` : ""),
  //         city: p.city || "",
  //         country: p.country || "",
  //         phone: p.phone || "",
  //         dob: p.dateOfBirth ? p.dateOfBirth.substring(0, 10) : "",
  //         stage: g.gradeLevel || "",
  //       }));
  //     }
  //   };
  //   getWaitingListUser();
  // }, []);

  // countriesList imported from common-utils
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setForm((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep(1);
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
      // idCard is not required by API, but you can encode if needed
      // const idCardEncoded = await encodeFile(form.idCard);

      // Split name into first and last
      let firstName = "",
        lastName = "";
      if (form.name) {
        const parts = form.name.trim().split(" ");
        firstName = parts[0];
        lastName = parts.slice(1).join(" ");
      }

      // Compose API payload
      const payload = {
        user_type: "student",
        clerk_user_id,
        selfie: selfieEncoded,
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
          userType: "student",
          gradeLevel: form.stage,
          experienceLevel: "beginner",
        },
      };
      console.log("Payload for submission:", payload);
      await api.verification.submitVerification(payload);
      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setSubmitting(false);
      alert("Submission failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-200 py-8 px-2">
      <div className="flex flex-col items-center mb-6">
        <img
          src={LOGO}
          alt="iLearn Tutors Logo"
          className="w-24 h-24 mb-2 drop-shadow-xl"
        />
        <h1 className="text-3xl font-extrabold text-blue-700 mb-1 tracking-tight">
          Student Signup
        </h1>
        <p className="text-gray-600 text-lg">
          Join iLearn Tutors and unlock your learning journey!
        </p>
      </div>
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-lg">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12">
            <img
              src={LOGO}
              alt="iLearn Tutors Logo"
              className="w-20 h-20 mb-4"
            />
            <h2 className="text-2xl font-bold text-green-600 mb-2">
              Request Received!
            </h2>
            <p className="text-gray-700 text-center mb-4">
              Thank you for applying. Your request has been received.
              <br />
              You will get your account approval within one day.
            </p>
            <div className="text-blue-700 font-semibold">
              Team iLearn Tutors
            </div>
          </div>
        ) : (
          <form onSubmit={step === 1 ? handleNext : handleSubmit}>
            <StepIndicator step={step} />
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="full-name"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="stage"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Stage
                  </label>
                  <select
                    name="stage"
                    value={form.stage}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="">Select your stage</option>
                    {keyStages.map((ks) => (
                      <option key={ks.value} value={ks.value}>
                        {ks.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label
                      htmlFor="city"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="country"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      Country
                    </label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                      <option value="">Select country</option>
                      {countries.map((country) => (
                        <option key={country.code} value={country.name}>
                          {country.name}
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
                        className="w-full mt-2 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        placeholder="Please specify your country"
                      />
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone-number"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div>
                  <label
                    htmlFor="date-of-birth"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors mt-2 shadow-md"
                >
                  Next: Upload Selfie & ID
                </button>
              </div>
            )}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="upload-selfie"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Upload Selfie{" "}
                    <span className="text-xs text-gray-500">
                      (jpg, png, max 5MB)
                    </span>
                  </label>
                  <input
                    type="file"
                    name="selfie"
                    accept="image/*"
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-2 border rounded-lg bg-gray-50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="upload-id-card"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Upload ID Card{" "}
                    <span className="text-xs text-gray-500">
                      (jpg, png, pdf, max 5MB)
                    </span>
                  </label>
                  <input
                    type="file"
                    name="idCard"
                    accept="image/*,application/pdf"
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-2 border rounded-lg bg-gray-50"
                  />
                </div>
                <div className="flex justify-between items-center mt-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 px-6 rounded-lg shadow"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-8 rounded-lg shadow-md transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default StudentApplicationForm;
