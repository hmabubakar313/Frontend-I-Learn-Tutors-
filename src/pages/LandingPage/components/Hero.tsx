import type React from "react";
import { useNavigate } from "react-router-dom";
import StudentIcon from "@/assets/icons/avatar/ai-bot.svg?react";
import MeddleAIIcon from "@/assets/icons/avatar/maddle-ai.svg?react";
import ParentIcon from "@/assets/icons/avatar/parent.svg?react";

const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="bg-[#FEF3E9] relative min-h-screen overflow-hidden pt-28">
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

        {/* Brain Mascots */}
        <div className="flex items-end justify-center gap-4 sm:gap-8 lg:gap-12 flex-wrap px-4">
          {/* Yellow Brain with Magnifier */}
          <div
            className="flip-wrapper"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "scaleX(-1)",
            }}
          >
            <div
              className="hero-animate-bounce-in"
              style={{ animationDelay: "600ms" }}
            >
              <MeddleAIIcon
                className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-contain animate-float drop-shadow-lg"
                aria-hidden
                role="img"
                style={{ display: "block" }}
              />
            </div>
          </div>

          {/* Red Brain with Backpack */}
          <div
            className="hero-animate-bounce-in"
            style={{ animationDelay: "800ms" }}
          >
            <ParentIcon
              className="w-full h-40 sm:w-32 sm:h-32 lg:w-full lg:h-48 object-contain hero-animate-float drop-shadow-lg"
              aria-hidden
              role="img"
              style={{ display: "block", animationDelay: "1000ms" }}
            />
          </div>

          {/* Pink Brain */}
          <div
            className="hero-animate-bounce-in"
            style={{ animationDelay: "1200ms" }}
          >
            <StudentIcon
              className="w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 object-contain hero-animate-float drop-shadow-lg"
              aria-hidden
              role="img"
              style={{ display: "block", animationDelay: "1400ms" }}
            />
          </div>
        </div>

        {/* Decorative cloud-like circles (8) that overlap avatars: bigger on the ends, smaller toward center */}
        <div className="absolute left-0 right-0 bottom-0 flex items-end justify-center pointer-events-none z-20">
          <div className="relative w-full flex items-end justify-center">
            {/* left-most (largest) */}
            <div className="absolute -left-20 w-64 h-64 bg-white rounded-t-full" />
            <div className="absolute left-[5%] w-56 h-56 bg-white rounded-t-full" />
            <div className="absolute left-[15%] w-48 h-48 bg-white rounded-t-full" />
            <div className="absolute left-[23%] w-36 h-36 bg-white rounded-t-full" />
            {/* gradually smaller toward center */}
            <div className="absolute left-[30%] w-32 h-32 bg-white rounded-t-full" />
            <div className="absolute left-[36%] w-32 h-32 bg-white rounded-t-full" />
            <div className="absolute left-[42%] w-32 h-32 bg-white rounded-t-full" />
            {/* center smallest */}
            <div className="absolute left-[50%] w-32 h-32 bg-white rounded-t-full" />
            {/* symmetrically larger toward right */}
            <div className="absolute right-[42%] w-32 h-32 bg-white rounded-t-full" />
            <div className="absolute right-[36%] w-32 h-32 bg-white rounded-t-full" />
            <div className="absolute right-[30%] w-32 h-32 bg-white rounded-t-full" />
            {/* right-most (largest) */}
            <div className="absolute right-[23%] w-36 h-36 bg-white rounded-t-full" />{" "}
          </div>
          <div className="absolute right-[15%] w-48 h-48 bg-white rounded-t-full" />
          <div className="absolute right-[5%] w-56 h-56 bg-white rounded-t-full" />
          <div className="absolute -right-20 w-64 h-64 bg-white rounded-t-full" />
        </div>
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
