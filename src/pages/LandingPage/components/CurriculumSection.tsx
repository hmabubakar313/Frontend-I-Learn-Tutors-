import type React from "react";
import MeddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import { CurriculumStages } from "../../../../actions/CurriculumStages";

const UKCurriculumSection: React.FC = () => {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto z-10">
        {/* Header with Character */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-6">
          <div className="flex-1">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Aligned with the UK National Curriculum
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl">
              Our platform provides structured, curriculum-aligned lessons for
              students from Key Stage 1 to GCSE — ensuring academic consistency
              and progress.
            </p>
          </div>

          {/* Yellow Brain Character */}
          <div
            className="curr-animate-bounce-gentle curr-animate-slide self-center"
            style={{ animationDelay: "600ms" }}
          >
            <MeddleAIIcon
              className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-contain curr-animate-float drop-shadow-lg"
              aria-hidden
              role="img"
              style={{ display: "block" }}
            />
          </div>
        </div>

        {/* Mobile View - Grid Layout */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 z-10">
          {CurriculumStages.map((stage) => (
            <div
              key={stage.id}
              className={`${stage.bgColor} rounded-2xl p-6 ${stage.borderColor} transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 curr-animate-fade-in group relative overflow-hidden`}
              style={{ animationDelay: `${stage.delay}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-center mb-4">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <span className="text-4xl">{stage.icon}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  {stage.title}
                </h3>

                <p className="text-gray-700 text-center mb-4 text-sm font-medium leading-relaxed">
                  {stage.subtitle}
                </p>

                <div className="flex justify-center">
                  <span className="inline-block bg-white/80 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full text-sm font-bold border-2 border-white/60 shadow-sm">
                    {stage.ageRange}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View - Circular Layout */}
        <div
          className="hidden lg:block relative"
          style={{
            minHeight: "850px",
            paddingTop: "50px",
            paddingBottom: "50px",
          }}
        >
          {/* Central Connection Hub */}
          <div
            className="absolute left-1/2 top-1/2 w-28 h-28 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-full flex items-center justify-center shadow-2xl z-30 curr-animate-pulse-slow"
            style={{ transform: "translate(-50%, -50%)" }}
          >
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-orange-500"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>
          </div>

          {/* Connection Lines - SVG with proper coordinates */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 1 }}
          >
            {/* Top Left */}
            <line
              x1="50%"
              y1="50%"
              x2="18%"
              y2="20%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
            />
            {/* Top Right */}
            <line
              x1="50%"
              y1="50%"
              x2="82%"
              y2="20%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
              style={{ animationDelay: "0.2s" }}
            />
            {/* Middle Left */}
            <line
              x1="50%"
              y1="50%"
              x2="5%"
              y2="50%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
              style={{ animationDelay: "0.4s" }}
            />
            {/* Middle Right */}
            <line
              x1="50%"
              y1="50%"
              x2="95%"
              y2="50%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
              style={{ animationDelay: "0.6s" }}
            />
            {/* Bottom Left */}
            <line
              x1="50%"
              y1="50%"
              x2="18%"
              y2="80%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
              style={{ animationDelay: "0.8s" }}
            />
            {/* Bottom Right */}
            <line
              x1="50%"
              y1="50%"
              x2="82%"
              y2="80%"
              stroke="#9ca3af"
              strokeWidth="3"
              strokeDasharray="10,8"
              className="curr-animate-dash"
              style={{ animationDelay: "1s" }}
            />
          </svg>

          {/* Positioned Cards */}
          {CurriculumStages.map((stage, index) => {
            const positions = [
              { left: "18%", top: "20%" }, // Top Left
              { left: "82%", top: "20%" }, // Top Right
              { left: "5%", top: "50%" }, // Middle Left
              { left: "95%", top: "50%" }, // Middle Right
              { left: "18%", top: "80%" }, // Bottom Left
              { left: "82%", top: "80%" }, // Bottom Right
            ];

            return (
              <div
                key={stage.id}
                className={`absolute ${stage.bgColor} rounded-3xl p-6 ${stage.borderColor} transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:z-40 curr-animate-scale-in group overflow-hidden shadow-xl`}
                style={{
                  ...positions[index],
                  width: "300px",
                  transform: `translate(-50%, -50%)`,
                  animationDelay: `${stage.delay}ms`,
                  zIndex: 10,
                }}
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="flex items-center justify-center mb-4">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <span className="text-4xl">{stage.icon}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">
                    {stage.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-gray-700 text-center mb-4 text-sm font-medium leading-relaxed">
                    {stage.subtitle}
                  </p>

                  {/* Age Badge */}
                  <div className="flex justify-center">
                    <span className="inline-block bg-white/80 backdrop-blur-sm text-gray-900 px-4 py-2 rounded-full text-sm font-bold border-2 border-white/60 shadow-sm">
                      {stage.ageRange}
                    </span>
                  </div>

                  {/* Decorative Dots */}
                  <div className="absolute top-3 right-3 w-2 h-2 bg-current opacity-30 rounded-full"></div>
                  <div className="absolute bottom-3 left-3 w-2 h-2 bg-current opacity-30 rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Call to Action */}
        <div
          className="mt-16 text-center curr-animate-fade-in"
          style={{ animationDelay: "600ms" }}
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-100">
            <p className="text-lg text-gray-700 mb-4 font-medium">
              Comprehensive curriculum coverage from early years to higher
              education
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
                📝 Structured Learning
              </span>
              <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
                ✅ Progress Tracking
              </span>
              <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
                🎯 Exam Focused
              </span>
              <span className="px-4 py-2 bg-white rounded-full text-sm font-semibold text-gray-700 shadow-sm">
                👨‍🏫 Expert Tutors
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes curr-fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes curr-scaleIn {
          from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }

        @keyframes curr-bounceGentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes curr-pulseSlow {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
          }
        }

        @keyframes curr-dash {
          0% {
            stroke-dashoffset: 18;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }

        .curr-animate-scale-in {
          animation: curr-scaleIn 0.8s ease-out forwards;
          opacity: 0;
        }

        .curr-animate-fade-in {
          animation: curr-fadeIn 1s ease-out forwards;
          opacity: 0;
        }

        .curr-animate-bounce-gentle {
          animation: curr-bounceGentle 3s ease-in-out infinite;
        }

        .curr-animate-pulse-slow {
          animation: curr-pulseSlow 3s ease-in-out infinite;
        }

        .curr-animate-dash {
          animation: curr-dash 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default UKCurriculumSection;
