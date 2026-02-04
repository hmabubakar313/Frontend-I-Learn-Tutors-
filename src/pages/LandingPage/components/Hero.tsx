import type React from "react";
import { useNavigate } from "react-router-dom";
import StudentIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import MeddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import ParentIcon from "@/assets/icons/avatar/parent.svg?react";

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-[#FEF3E9] relative overflow-hidden pt-28">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        {/* Top Badge */}
        <div className="text-center mb-4 hero-animate-fade-in">
          <span className="inline-flex items-center gap-2 text-sm text-gray-600 font-medium px-4 py-2 bg-white/60 rounded-full backdrop-blur-sm border border-gray-200">
            <span className="text-yellow-500">⚡</span>
            UK Curriculum Specialists • Ages 5-16
          </span>
        </div>

        {/* Main Heading */}
        <div className="text-center mb-6 hero-animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-bold text-gray-900 leading-tight">
            Transform Learning Achieve
          </h1>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-bold text-[#A168BE] mt-2">
            Excellence
          </h2>
        </div>

        {/* Subheading */}
        <p
          className="text-center text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto mb-8 hero-animate-fade-in-up px-4"
          style={{ animationDelay: "200ms" }}
        >
          Join thousands of students achieving their academic goals with
          personalised tutoring and intelligent learning support.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 sm:mb-16 hero-animate-fade-in-up px-4"
          style={{ animationDelay: "400ms" }}
        >
          <button className="w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full font-semibold text-base sm:text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl">
            Free Trial
          </button>
          <button
            onClick={() => {
              navigate("/register/tutor");
            }}
            className="w-full sm:w-auto bg-purple-500 hover:bg-purple-600 text-white px-8 py-4 rounded-full font-semibold text-base sm:text-lg transition-all transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <span>⭐</span>
            Apply as Tutor
          </button>
        </div>

        {/* Hero Image */}
      </div>
        <div className="relative hero-animate-float">
          <img
            src="/hero-avatars.jpg"
            alt="Hero Illustration"
            className="w-full"
          />
        </div>

      <style>{`
        @keyframes hero-fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes hero-fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hero-bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(100px);
          }
          50% {
            transform: scale(1.05) translateY(-10px);
          }
          70% {
            transform: scale(0.95) translateY(5px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes hero-float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-25px);
          }
        }

        .hero-animate-fade-in {
          animation: hero-fadeIn 1s ease-out forwards;
        }

        .hero-animate-fade-in-up {
          animation: hero-fadeInUp 1s ease-out forwards;
          opacity: 0;
        }

        .hero-animate-bounce-in {
          animation: hero-bounceIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
          opacity: 0;
        }

        .hero-animate-float {
          animation: hero-float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
