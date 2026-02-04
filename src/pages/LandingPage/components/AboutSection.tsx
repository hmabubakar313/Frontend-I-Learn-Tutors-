import { Award, TrendingUp, Users } from "lucide-react";
import type React from "react";
import KeyStage2Icon from "@/assets/icons/avatar/stage-2.svg?react";
import {
  AffordableLearningIcon,
  ContinousSupportIcon,
  ProvenOutcomesIcon,
} from "../LandingPageIcons";

const AboutSection: React.FC = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 bg-[#FFF8F6]">
      <div className="mx-auto">
        {/* Main Grid Layout */}
        <div className="md:flex items-center">
          {/* Left Side - Logo Tree */}
          <div className="flex w-full justify-center lg:justify-start mb-8 md:mb-0">
            <div className="relative flex justify-center w-full md:w-auto">
              <img
                src="/ilearn-tutors-logo.png"
                alt="I Learn Tutors"
                className="w-1/3 md:w-full md:max-w-md h-auto object-contain drop-shadow-2xl"
                onError={(e) => {
                  // Fallback to creating a simple representation
                  e.currentTarget.style.display = "none";
                }}
              />
              {/* Fallback SVG if image doesn't load */}
              <svg
                className="hidden w-full max-w-md"
                viewBox="0 0 400 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Brain Tree Illustration */}
                <defs>
                  <linearGradient
                    id="treeGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#2d5a4d" />
                    <stop offset="50%" stopColor="#3d7a63" />
                    <stop offset="100%" stopColor="#1e3a32" />
                  </linearGradient>
                </defs>

                {/* Trunk */}
                <path
                  d="M180 350 L180 250 Q180 240 190 240 L210 240 Q220 240 220 250 L220 350"
                  fill="url(#treeGradient)"
                />

                {/* Brain-like Canopy */}
                <circle
                  cx="200"
                  cy="180"
                  r="120"
                  fill="#3d7a63"
                  opacity="0.9"
                />
                <circle cx="150" cy="150" r="80" fill="#4d8a73" opacity="0.8" />
                <circle cx="250" cy="150" r="80" fill="#4d8a73" opacity="0.8" />
                <circle cx="180" cy="120" r="60" fill="#5d9a83" opacity="0.7" />
                <circle cx="220" cy="120" r="60" fill="#5d9a83" opacity="0.7" />

                {/* Logo Text */}
                <text
                  x="200"
                  y="180"
                  fontSize="40"
                  fontWeight="bold"
                  fill="#fff"
                  textAnchor="middle"
                >
                  ILearn
                </text>
                <text
                  x="200"
                  y="220"
                  fontSize="35"
                  fontWeight="bold"
                  fill="#1e3a32"
                  textAnchor="middle"
                >
                  Tutors
                </text>
              </svg>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                About I Learn Tutor
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                I Learn Tutor was founded with a mission to redefine learning
                for students across the world. Through our interactive online
                platform, UK-certified tutors provide personalized lessons,
                measurable progress tracking, and continuous academic support.
              </p>
            </div>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Qualified Tutors */}
              <div className="bg-blue-50 rounded-3xl p-6 pt-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-blue-700">
                    Qualified
                    <br />
                    Tutors
                  </h3>
                  <KeyStage2Icon className="w-24 h-24" />
                </div>
                <p className="text-gray-600 text-sm">UK-certified educators</p>
              </div>

              {/* Affordable Learning */}
              <div className="bg-[#D3F9D8] rounded-3xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-green-700">
                    Affordable
                    <br />
                    Learning
                  </h3>
                  <AffordableLearningIcon />
                </div>
                <p className="text-gray-600 text-sm">
                  Accessible pricing for all
                </p>
              </div>

              {/* Proven Outcomes */}
              <div className="bg-[#FFF5DB] rounded-3xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 md:translate-y-[-20%]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-orange-600">
                    Proven
                    <br />
                    Outcomes
                  </h3>
                  <ProvenOutcomesIcon />
                </div>
                <p className="text-gray-600 text-sm">
                  Measurable student success
                </p>
              </div>

              {/* Continuous Support */}
              <div className="bg-[#F9ECFF] rounded-3xl p-6  transition-all duration-300 hover:shadow-lg hover:-translate-y-1 md:translate-y-[-20%]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-purple-700">
                    Continuous
                    <br />
                    Support
                  </h3>
                  <ContinousSupportIcon />
                </div>
                <p className="text-gray-600 text-sm">Always here to help</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-16 relative">
          <div className="bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-3xl p-8 lg:p-12 border-2 border-blue-100 overflow-hidden">
            {/* Decorative Quote Marks */}
            <div className="absolute top-4 left-4 text-6xl text-blue-200 font-serif opacity-50">
              "
            </div>
            <div className="absolute bottom-4 right-4 text-6xl text-purple-200 font-serif opacity-50">
              "
            </div>

            <div className="relative z-10 max-w-4xl mx-auto text-center">
              <p className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4 italic leading-relaxed">
                "Education is the most powerful weapon which you can use to
                change the world."
              </p>
              <p className="text-lg text-gray-600 font-semibold mb-6">
                — Nelson Mandela
              </p>
              <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-6 rounded-full"></div>
              <p className="text-base lg:text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
                At I Learn Tutors, we're not just teaching subjects, we're
                shaping minds, inspiring innovation, and building the foundation
                for a brighter future.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Why I Learn Tutors is Ideal for Everyone
          </h3>

          <div className="grid md:grid-cols-3 gap-6">
            {/* For Students */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-blue-300 transition-all duration-300 hover:shadow-xl">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <TrendingUp className="w-7 h-7 text-blue-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">
                For Students
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Personalised learning paths, 24/7 AI support, and expert tutors
                who understand your unique goals and challenges.
              </p>
            </div>

            {/* For Parents */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-purple-300 transition-all duration-300 hover:shadow-xl">
              <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">
                For Parents
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Complete transparency with progress tracking, Enhanced
                DBS-checked tutors, and curriculum-aligned learning that
                supports school success.
              </p>
            </div>

            {/* For Educators */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-pink-300 transition-all duration-300 hover:shadow-xl">
              <div className="w-14 h-14 bg-pink-100 rounded-full flex items-center justify-center mb-6 mx-auto">
                <Award className="w-7 h-7 text-pink-600" />
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-4 text-center">
                For Educators
              </h4>
              <p className="text-gray-600 leading-relaxed text-center">
                Join our community of verified professionals, share your
                expertise, earn competitive rates, and make a lasting impact on
                student success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
