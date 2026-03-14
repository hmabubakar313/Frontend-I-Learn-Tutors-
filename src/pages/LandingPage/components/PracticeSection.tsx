import { ArrowRight, BookOpen, FileText, Sparkles, Star } from "lucide-react";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const PracticeSection: React.FC = () => {
  const navigate = useNavigate();

  const sections = [
    {
      title: "Practice Sessions",
      emoji: "📖",
      description:
        "Interactive practice sessions for all UK Key Stages, from ages 5-18. Covering all subjects with expert guidance.",
      gradient: "from-blue-500 via-purple-500 to-pink-500",
      icon: BookOpen,
      iconColor: "text-purple-600",
      route: "/exam-boards",
    },
    {
      title: "Unlimited Worksheets",
      emoji: "📝",
      description:
        "Access thousands of worksheets in multiple languages including Arabic, French, Spanish, and English.",
      gradient: "from-green-500 via-teal-500 to-cyan-500",
      icon: FileText,
      iconColor: "text-green-600",
      route: "/exam-boards",
    },
    {
      title: "Learning Resources",
      emoji: "🎯",
      description:
        "Professional audio, educational videos, and multi-language support for an immersive learning experience.",
      gradient: "from-purple-600 via-pink-600 to-rose-600",
      icon: Star,
      iconColor: "text-pink-600",
      route: "/exam-boards",
    },
  ];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden">
      {/* Decorative background elements with organic shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-10 left-10 w-32 h-32 bg-yellow-300 opacity-20 animate-bounce"
          style={{ borderRadius: "63% 37% 54% 46% / 55% 48% 52% 45%" }}
        />
        <div
          className="absolute top-40 right-20 w-28 h-28 bg-pink-300 opacity-20 animate-bounce"
          style={{
            borderRadius: "48% 52% 68% 32% / 42% 28% 72% 58%",
            animationDelay: "1s",
          }}
        />
        <div
          className="absolute bottom-20 left-1/4 w-36 h-36 bg-blue-300 opacity-20 animate-bounce"
          style={{
            borderRadius: "73% 27% 46% 54% / 38% 62% 38% 62%",
            animationDelay: "2s",
          }}
        />
        <div
          className="absolute bottom-40 right-1/3 w-24 h-24 bg-purple-300 opacity-20 animate-bounce"
          style={{
            borderRadius: "38% 62% 63% 37% / 70% 33% 67% 30%",
            animationDelay: "0.5s",
          }}
        />
        <div
          className="absolute top-1/2 left-10 w-20 h-20 bg-green-300 opacity-15 animate-bounce"
          style={{
            borderRadius: "60% 40% 30% 70% / 60% 30% 70% 40%",
            animationDelay: "1.5s",
          }}
        />
        <div
          className="absolute top-1/3 right-10 w-28 h-28 bg-orange-300 opacity-15 animate-bounce"
          style={{
            borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
            animationDelay: "2.5s",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 animate-fade-in">
            <div className="relative">
              <img
                src="/ilearn-tutors-logo.png"
                alt="I Learn Tutors"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain animate-pulse"
              />
              <Sparkles
                className="absolute -top-2 -right-2 w-6 h-6 text-yellow-500 animate-spin"
                style={{ animationDuration: "3s" }}
              />
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight">
              Key Stage Practice Sessions & Unlimited Worksheets
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto font-medium">
            Comprehensive learning resources for all ages and subjects!
          </p>
        </div>

        {/* Three Simple Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {sections.map((section, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl hover:scale-105 transition-all duration-300 border-4 border-transparent hover:border-purple-300 overflow-visible bg-white"
              style={{
                borderRadius:
                  index === 0
                    ? "30% 70% 70% 30% / 30% 30% 70% 70%"
                    : index === 1
                      ? "70% 30% 30% 70% / 70% 70% 30% 30%"
                      : "50% 50% 50% 50% / 35% 65% 35% 65%",
              }}
            >
              <CardHeader
                className={`text-center bg-gradient-to-br ${section.gradient} text-white pb-8 pt-10 relative overflow-hidden`}
                style={{
                  borderRadius:
                    index === 0
                      ? "30% 70% 0% 0% / 30% 30% 0% 0%"
                      : index === 1
                        ? "70% 30% 0% 0% / 70% 70% 0% 0%"
                        : "50% 50% 0% 0% / 35% 65% 0% 0%",
                }}
              >
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
                <div className="relative z-10">
                  <div
                    className="w-24 h-24 bg-white flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 transition-transform duration-300"
                    style={{
                      borderRadius: "42% 58% 70% 30% / 45% 45% 55% 55%",
                    }}
                  >
                    <section.icon
                      className={`w-12 h-12 ${section.iconColor}`}
                    />
                  </div>
                  <CardTitle className="text-2xl sm:text-3xl font-black mb-2">
                    {section.title} {section.emoji}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-8 text-center">
                <CardDescription className="text-gray-700 text-base sm:text-lg mb-8 leading-relaxed">
                  {section.description}
                </CardDescription>
                <Button
                  className={`w-full bg-gradient-to-r ${section.gradient} hover:opacity-90 text-white font-bold py-6 text-base shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group`}
                  style={{ borderRadius: "25px 45px 25px 45px" }}
                  onClick={() => navigate(section.route)}
                >
                  Learn More
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Simple Call to Action */}
        <div className="text-center mt-16">
          <Card
            className="bg-gradient-to-br from-purple-600 via-pink-600 to-rose-600 text-white shadow-2xl overflow-hidden border-4 border-white/20 hover:scale-[1.02] transition-all duration-300"
            style={{ borderRadius: "50% 50% 50% 50% / 35% 35% 65% 65%" }}
          >
            <CardContent className="p-8 sm:p-12">
              <div className="flex items-center justify-center gap-3 mb-6">
                <Star
                  className="w-10 h-10 text-yellow-300 animate-spin"
                  style={{ animationDuration: "3s" }}
                />
                <h3 className="text-3xl sm:text-4xl font-black">
                  Start Learning Today!
                </h3>
                <Star
                  className="w-10 h-10 text-yellow-300 animate-spin"
                  style={{
                    animationDuration: "3s",
                    animationDirection: "reverse",
                  }}
                />
              </div>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Get unlimited access to all practice sessions, worksheets, and
                learning resources!
              </p>
              <Button
                size="lg"
                className="bg-white text-purple-600 hover:bg-yellow-300 hover:text-purple-700 font-black text-lg px-12 py-8 shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 border-4 border-purple-300"
                style={{ borderRadius: "30px 50px 30px 50px" }}
                onClick={() => navigate("/exam-boards")}
              >
                Subscribe Now 🚀
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PracticeSection;
