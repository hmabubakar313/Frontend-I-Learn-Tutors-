import type React from "react";

// import BookIcon from "../../../assets/icons/book.svg?react";
// import DoubleTickIcon from "../../../assets/icons/double-tick.svg?react";
// import HandFullIcon from "../../../assets/icons/hand-full.svg?react";

import { useNavigate } from "react-router-dom";
import {
  CommunityImpactIcon,
  EducationForAllIcon,
  TransparencyIcon,
} from "../LandingPageIcons";

const CharityImpact: React.FC = () => {
  const navigate = useNavigate();

  const handleDonation = async () => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL || ""}/payments/direct-donation?amount=2500`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        },
      );
      const result = await response.json();
      if (result.success) {
        window.location.href = result.checkout_url;
      }
    } catch (e) {
      console.error("Payment error:", e);
    }
  };

  const features = [
    {
      icon: <EducationForAllIcon />,
      title: "Education for All",
      description:
        "Bridging gaps through online learning access, ensuring no student is left behind regardless of location or circumstance.",
      bgColor: "bg-[#D3F9D8]",
      iconBgColor: "bg-white",
      borderColor: "border-green-100",
    },
    {
      icon: <CommunityImpactIcon />,
      title: "Community Impact",
      description:
        "Partnering with NGOs to empower underprivileged learners and create lasting educational opportunities.",
      bgColor: "bg-[#F9ECFF]",
      iconBgColor: "bg-white",
      borderColor: "border-purple-100",
    },
    {
      icon: <TransparencyIcon />,
      title: "Transparency",
      description:
        "100% of sponsorships go directly to learning resources, with full accountability and regular updates.",
      bgColor: "bg-[#EAF5FF]",
      iconBgColor: "bg-white",
      borderColor: "border-blue-100",
    },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Supporting Vulnerable Students Worldwide
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-4xl leading-relaxed">
            At I Learn Tutor, we believe every child deserves quality education
            — regardless of their background. Our programs connect passionate
            tutors with students who need academic support the most.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${feature.bgColor} rounded-3xl p-8 border-2 ${feature.borderColor} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
            >
              {/* Icon */}
              <div
                className={`${feature.iconBgColor} w-16 h-16 rounded-full flex items-center justify-center mb-6 shadow-md`}
              >
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-br from-red-50 via-pink-50 to-orange-50 rounded-3xl p-8 lg:p-12 border-2 border-red-100">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-red-500 to-pink-500 rounded-full mb-6">
              <span className="text-3xl">❤️</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold mb-4 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Transform a Life Today
            </h3>

            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Your donations directly fund free education for children facing
              hardship. We're transforming lives in Morocco, expanding to Gaza,
              Africa, and supporting vulnerable UK students.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={handleDonation}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white py-4 px-8 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                ❤️ Donate £25 - Transform a Life
              </button>
              <button
                onClick={() => navigate("/donate")}
                className="border-2 border-red-500 text-red-600 hover:bg-red-50 py-4 px-8 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                🌍 View All Charity Causes
              </button>
            </div>

            {/* Transparency Notice */}
            <div className="bg-yellow-50 rounded-2xl p-6 border-2 border-yellow-200">
              <p className="text-sm text-yellow-800">
                <strong className="font-bold">
                  100% Transparency Promise:
                </strong>{" "}
                All donations go directly to student support. Administrative
                costs are covered separately to ensure maximum impact for
                vulnerable students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CharityImpact;
