import { countriesList } from "../../lib/common-utils";

const LOGO = "/main_logo.png";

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

const ParentApplicationForm = () => {
  // const { user } = useUser();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "",
    state: "",
    country: "",
    otherCountry: "",
    childName: "",
    childEmail: "",
    childGrade: "",
    selfie: null,
    parentIdCard: null,
    childIdCard: null,
  });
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
    // Get email from Clerk user
    // const email =
    //   typeof user?.primaryEmailAddress === "object" &&
    //   user?.primaryEmailAddress?.emailAddress
    //     ? user.primaryEmailAddress.emailAddress
    //     : user?.primaryEmailAddress || "";
    // Simulate API call, include email in submission
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1800);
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
          Parent Signup
        </h1>
        <p className="text-gray-600 text-lg">
          Join iLearn Tutors as a parent and help your child succeed!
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
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                      htmlFor="state"
                      className="block text-gray-700 font-semibold mb-1"
                    >
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={form.state}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="State"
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
                    htmlFor="child-name"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Child's Name
                  </label>
                  <input
                    type="text"
                    name="childName"
                    value={form.childName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your child's name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="child-email"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Child's Email
                  </label>
                  <input
                    type="email"
                    name="childEmail"
                    value={form.childEmail}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your child's email"
                  />
                </div>
                <div>
                  <label
                    htmlFor="child-grade"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Child's Grade
                  </label>
                  <input
                    type="text"
                    name="childGrade"
                    value={form.childGrade}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Enter your child's grade"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition-colors mt-2 shadow-md"
                >
                  Next: Upload Selfie & ID Cards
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
                    htmlFor="upload-parent-id"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Upload Parent's ID Card{" "}
                    <span className="text-xs text-gray-500">
                      (jpg, png, pdf, max 5MB)
                    </span>
                  </label>
                  <input
                    type="file"
                    name="parentIdCard"
                    accept="image/*,application/pdf"
                    onChange={handleChange}
                    required
                    className="w-full px-2 py-2 border rounded-lg bg-gray-50"
                  />
                </div>
                <div>
                  <label
                    htmlFor="upload-child-id"
                    className="block text-gray-700 font-semibold mb-1"
                  >
                    Upload Child's ID Card{" "}
                    <span className="text-xs text-gray-500">
                      (jpg, png, pdf, max 5MB)
                    </span>
                  </label>
                  <input
                    type="file"
                    name="childIdCard"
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

export default ParentApplicationForm;
