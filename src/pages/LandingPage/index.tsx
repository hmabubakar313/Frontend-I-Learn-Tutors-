import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FileText,
  Globe,
  Shield,
  Star,
  Upload,
  Users,
  Video,
  Volume2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import CharityDonation from "@/components/CharityDonation";
import FloatingSocialButton from "@/components/FloatingSocialButton";
import MainFooter from "@/components/MainFooter";
import Header from "@/components/Navigation/Navbar";
import SubscriptionPayment from "@/components/SubscriptionPayment";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRedirectBasedOnRole } from "@/hooks/useRedirectBasedOnRole";
import { BACKEND_URL } from "@/services/api";
import AboutSection from "./components/AboutSection";
import CharityImpact from "./components/CharityImpact";
import ChildServices from "./components/ChildServices";
import UKCurriculumSection from "./components/CurriculumSection";
import Hero from "./components/Hero";
import {
  gdprPolicy,
  hardshipFunds,
  platformInfo,
  refundPolicy,
  safeguardingPolicy,
  supportInfo,
  termsConditions,
} from "./contents";

export default function LandingPage() {
  const { isLoading } = useRedirectBasedOnRole();

  if (isLoading) return <div>Loading...</div>;

  return <LandingPageUI />;
}

const LandingPageUI = () => {
  const navigate = useNavigate();

  // const { isLoaded } = useUser();

  const { t } = useLanguage();
  const [, setAnimatedStats] = useState({
    students: 0,
    tutors: 0,
    sessions: 0,
  });
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: "", content: "" });
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  const handleDonationClick = async (amount: any) => {
    if (amount === "custom") {
      // Open modal for custom amount
      setShowDonationModal(true);
    } else {
      // Process fixed amount donation directly
      try {
        const response = await fetch(
          `${BACKEND_URL}/donations/create-payment`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: amount,
              currency: "gbp",
              donation_type: "one-time",
              donor_message: `Quick donation of £${amount}`,
            }),
          },
        );

        if (response.ok) {
          const result = await response.json();
          if (result.success && result.checkout_url) {
            window.location.href = result.checkout_url;
          } else {
            throw new Error("Invalid payment response");
          }
        } else {
          const errorData = await response.json();
          throw new Error(errorData.detail || "Payment creation failed");
        }
      } catch (error) {
        console.error("Donation error:", error);
        alert("Unable to process donation. Please try again.");
      }
    }
  };

  useEffect(() => {
    // Animate stats numbers
    const targets = { students: 10000, tutors: 500, sessions: 25000 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      students: targets.students / steps,
      tutors: targets.tutors / steps,
      sessions: targets.sessions / steps,
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setAnimatedStats({
          students: Math.floor(increment.students * currentStep),
          tutors: Math.floor(increment.tutors * currentStep),
          sessions: Math.floor(increment.sessions * currentStep),
        });
        currentStep++;
      } else {
        setAnimatedStats(targets);
        clearInterval(timer);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const openModal = (title: string, content: string) => {
    setModalContent({ title, content });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalContent({ title: "", content: "" });
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Header />
      <FloatingSocialButton />

      {/* Hero Section (extracted to component) */}
      <Hero />

      {/* Charity Causes & Global Impact Section */}
      <CharityImpact />

      {/* About Us / Mission Section */}
      <AboutSection />

      {/* Features Section */}
      <ChildServices />

      {/* UK Curriculum Section */}
      <UKCurriculumSection />

      {/* Key Stage Practice Sessions & Unlimited Worksheets */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <img
                src="/ilearn-tutors-logo.png"
                alt="I Learn Tutors"
                className="w-16 h-16 object-contain mr-4"
                onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/ilearn-tutors-logo.svg";
                  // remove error handler to avoid loops
                  (target as any).onerror = null;
                }}
              />
              <h2 className="text-4xl font-bold">
                Key Stage Practice Sessions & Unlimited Worksheets
              </h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive practice materials for every Key Stage - Unlimited
              access for subscribers
            </p>
          </div>

          {/* Key Stage Practice Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Practice Sessions */}
            <Card className="group hover:shadow-2xl transition-all duration-300">
              <CardHeader className="text-center bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">
                  Key Stage Practice Sessions
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Interactive practice for all UK curriculum levels
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {[
                    {
                      stage: "Key Stage 1 (Ages 5-7)",
                      subjects: "Phonics, Number bonds, Basic writing",
                      sessions: "50+ sessions",
                    },
                    {
                      stage: "Key Stage 2 (Ages 7-11)",
                      subjects:
                        "Times tables, Reading comprehension, Science basics",
                      sessions: "75+ sessions",
                    },
                    {
                      stage: "Key Stage 3 (Ages 11-14)",
                      subjects:
                        "Algebra, Literature analysis, Science concepts",
                      sessions: "100+ sessions",
                    },
                    {
                      stage: "Key Stage 4 (Ages 14-16)",
                      subjects: "GCSE preparation, Advanced topics",
                      sessions: "120+ sessions",
                    },
                    {
                      stage: "A-Levels (Ages 16-18)",
                      subjects: "University preparation, Specialist subjects",
                      sessions: "150+ sessions",
                    },
                  ].map((ks, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-blue-50 transition-colours"
                    >
                      <h4 className="font-bold text-lg text-blue-600">
                        {ks.stage}
                      </h4>
                      <p className="text-gray-600 text-sm mb-2">
                        {ks.subjects}
                      </p>
                      <Badge
                        variant="outline"
                        className="bg-green-100 text-green-800"
                      >
                        {ks.sessions}
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  onClick={() => navigate("/exam-boards")}
                >
                  🎓 Edexcel, AQA, OCR Exam Prep
                </Button>
              </CardContent>
            </Card>

            {/* Unlimited Worksheets */}
            <Card className="group hover:shadow-2xl transition-all duration-300">
              <CardHeader className="text-center bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-t-lg">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl">Unlimited Worksheets</CardTitle>
                <CardDescription className="text-green-100">
                  Endless practice materials for subscribers
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {[
                    {
                      language: "Arabic Language",
                      icon: "🇸🇦",
                      worksheets: "500+ worksheets",
                      features: "Audio pronunciation, Cultural content",
                    },
                    {
                      language: "French Language",
                      icon: "🇫🇷",
                      worksheets: "400+ worksheets",
                      features: "Native audio, Grammar focus",
                    },
                    {
                      language: "Spanish Language",
                      icon: "🇪🇸",
                      worksheets: "400+ worksheets",
                      features: "Pronunciation guides, Culture",
                    },
                    {
                      language: "English Language",
                      icon: "🇬🇧",
                      worksheets: "600+ worksheets",
                      features: "Phonics, Grammar, Writing",
                    },
                    {
                      language: "All Key Stage Subjects",
                      icon: "📚",
                      worksheets: "1000+ worksheets",
                      features: "Math, Science, History, Geography",
                    },
                  ].map((lang, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-lg p-4 hover:bg-green-50 transition-colours"
                    >
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-2xl">{lang.icon}</span>
                        <h4 className="font-bold text-lg text-green-600">
                          {lang.language}
                        </h4>
                      </div>
                      <Badge
                        variant="outline"
                        className="bg-orange-100 text-orange-800 mb-2"
                      >
                        {lang.worksheets}
                      </Badge>
                      <p className="text-gray-600 text-sm">{lang.features}</p>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-6 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                  onClick={() => navigate("/exam-boards")}
                >
                  🎯 UK Exam Board Practice
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Audio & Video Features */}
          <Card className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-3xl font-bold text-center mb-8">
                🎯 Real Audio & Video APIs Included
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Volume2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Professional Audio</h4>
                  <p className="text-purple-100">
                    Native pronunciation for Arabic, French, Spanish, English
                    with multiple accent options
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Video className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">Educational Videos</h4>
                  <p className="text-purple-100">
                    AI-generated educational content with cultural context and
                    interactive elements
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold mb-2">
                    Multi-Language Support
                  </h4>
                  <p className="text-purple-100">
                    Complete support for 7+ languages with cultural immersion
                    content
                  </p>
                </div>
              </div>

              <div className="text-center mt-8">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-gray-100 font-bold text-wrap"
                  onClick={() => navigate("/unlimited-worksheets")}
                >
                  🚀 Subscribe for Unlimited Access - Start Learning Now!
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Charity Donation Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-50 via-pink-50 to-rose-50 border-y border-red-100">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-full p-3">
              <Users className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">
            Help Vulnerable Students Access Quality Education
          </h2>
          <div className="space-y-3 max-w-2xl mx-auto">
            <p className="text-lg text-gray-700">
              Collectively helping vulnerable students all around the world.
            </p>
            <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text">
              "Be the Future of Your Future."
            </p>
            <p className="text-gray-600">
              Support students who can't afford tutoring. Currently assisting
              education in Morocco (Fez), with plans to expand to Gaza, Africa,
              and other destitute countries. Your donation helps our Live Tutors
              change lives and develop the next generation of Leaders and
              Entrepreneurs.
            </p>
          </div>

          {/* Global Mission Highlights */}
          <div className="mt-8 grid md:grid-cols-3 gap-4 text-sm">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_113242-high.jpg?enable-io=true&enable=upscale&crop=1600%2C1921%2Cx160%2Cy0%2Csafe&width=1070&height=1284"
                  alt="Aid work in Morocco - visiting local village schools April 2025"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🇲🇦</div>
              <h3 className="font-semibold text-blue-600">Morocco (Fez)</h3>
              <p className="text-gray-600">
                Currently providing educational support and tutoring - Real
                photos from our April 2025 village school visits
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/unsplash/K0E6E0a0R3A.jpg?enable-io=true&enable=upscale&crop=1067%2C1280%2Cx427%2Cy0%2Csafe&width=800&height=960"
                  alt="Community outreach and educational support"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🌍</div>
              <h3 className="font-semibold text-green-600">Gaza & Africa</h3>
              <p className="text-gray-600">
                Expanding to support education in challenging regions
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <div className="mb-3">
                <img
                  src="https://primary.jwwb.nl/unsplash/F-SN9vieh_Y.jpg?enable-io=true&enable=upscale&crop=1920%2C2304%2Cx0%2Cy286%2Csafe&width=800&height=960"
                  alt="Support services for vulnerable students"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="text-2xl mb-2">🚀</div>
              <h3 className="font-semibold text-purple-600">Future Leaders</h3>
              <p className="text-gray-600">I Learn Tutors</p>
            </div>
          </div>

          {/* Additional Impact Images */}
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-4 shadow-md">
              <img
                src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115715-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                alt="Students engaged in learning activities"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-semibold text-gray-900 mb-2">
                Real Impact - Your Donations at Work
              </h4>
              <p className="text-gray-600 text-sm">
                Actual photos from our educational programs showing students
                engaged in transformative learning experiences
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-md">
              <img
                src="https://primary.jwwb.nl/public/u/m/m/temp-zkjxmneyrcvqehjvmbsi/20250418_115618-high.jpg?enable-io=true&fit=bounds&width=1070&height=535"
                alt="Students participating in educational activities"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="font-semibold text-gray-900 mb-2">
                Building Future Leaders
              </h4>
              <p className="text-gray-600 text-sm">
                Empowering students worldwide to become tomorrow's entrepreneurs
                and changemakers through quality education
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={() => setShowDonationModal(true)}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                ❤️ Donate Now - Support a Student
              </Button>
              <Button
                onClick={() => setShowSubscriptionModal(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
              >
                🚀 Subscribe Now - Premium Access
              </Button>
              <div className="text-sm text-gray-600">
                <span className="font-semibold">150+ students</span> currently
                supported • <span className="font-semibold">100%</span> goes to
                education
                <br />
                <span className="text-blue-600 font-medium">
                  🌍 Currently active in Morocco (Fez) • Expanding to Gaza &
                  Africa
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">What Parents Are Saying</h2>
            <p className="text-xl text-gray-600">
              Real stories from families using I Learn Tutors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Johnson",
                role: "Parent of Emma, Year 10",
                content:
                  "I Learn Tutors has transformed Emma's confidence in Mathematics. Her GCSE preparation is going brilliantly!",
                rating: 5,
              },
              {
                name: "David Chen",
                role: "Parent of Alex, Year 8",
                content:
                  "The AI assistant helps Alex with homework every evening. It's like having a tutor available 24/7.",
                rating: 5,
              },
              {
                name: "Lisa Williams",
                role: "Parent of Sophie, Year 12",
                content:
                  "The A-Level Physics tutor is exceptional. Sophie's grades have improved dramatically.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300"
              >
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription className="text-base leading-relaxed italic">
                    "{testimonial.content}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Child's Learning?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of families already using I Learn Tutors to achieve
            academic excellence
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate("/auth/student")}
              className="px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
            >
              🎉 Start FREE 3-Day Trial
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
          <div className="mt-8 flex items-center justify-center space-x-8 text-sm opacity-75">
            <div className="flex items-center">
              <Shield className="w-4 h-4 mr-2" />
              Secure & Safe
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              24/7 Support
            </div>
            <div className="flex items-center">
              <Award className="w-4 h-4 mr-2" />
              Qualified Tutors
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img
                  src="/ilearn-tutors-logo.png"
                  alt="I Learn Tutors - Professional Education Logo"
                  className="w-12 h-12 object-contain bg-white rounded-md p-1"
                  style={{
                    display: "block",
                    filter: "drop-shadow(0 2px 4px rgba(255,255,255,0.1))",
                  }}
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                  I Learn Tutors
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering UK and international students with expert tutoring
                and AI-powered learning support across all Key Stages.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Find Tutors"].title,
                        platformInfo["Find Tutors"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Find Tutors
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["AI Assistant"].title,
                        platformInfo["AI Assistant"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    AI Assistant
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Study Materials"].title,
                        platformInfo["Study Materials"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Study Materials
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        platformInfo["Practice Tests"].title,
                        platformInfo["Practice Tests"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Practice Tests
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Help Center"].title,
                        supportInfo["Help Center"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Help Center
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Contact Us"].title,
                        supportInfo["Contact Us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Contact Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Safety"].title,
                        supportInfo["Safety"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Safety
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Community"].title,
                        supportInfo["Community"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Community
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal & Policies</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal("🛡️ Safeguarding Policy", safeguardingPolicy)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Safeguarding Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("🔒 GDPR Privacy Policy", gdprPolicy)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    GDPR Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openModal("❌ Refund Policy", refundPolicy)}
                    className="hover:text-white transition-colours text-left"
                  >
                    Refund Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("📜 Terms & Conditions", termsConditions)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal("🤝 Hardship Funds", hardshipFunds)
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Hardship Funds
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["About Us"].title,
                        supportInfo["About Us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Work with us"].title,
                        supportInfo["Work with us"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left flex items-center"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Work with us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Quality Standards"].title,
                        supportInfo["Quality Standards"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Quality Standards
                  </button>
                </li>
                <li>
                  <button
                    onClick={() =>
                      openModal(
                        supportInfo["Partnerships"].title,
                        supportInfo["Partnerships"].content,
                      )
                    }
                    className="hover:text-white transition-colours text-left"
                  >
                    Partnerships
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8">
            {/* Copyright */}
            <div className="text-center text-sm text-gray-400 border-t border-gray-800 pt-6">
              <p>
                &copy; 2025 I Learn Tutors. All rights reserved. | Registered in
                England & Wales
              </p>
              <p className="mt-1">
                DBS Checked Tutors | Enhanced Safeguarding Standards | ICO
                Registered: ZB908996
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal for Footer Links */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[95vh] overflow-y-auto shadow-2xl border-2 border-gray-200">
            <div className="p-4 sm:p-6 lg:p-8 bg-white">
              <div className="flex justify-between items-start mb-6 sticky top-0 bg-white pb-4 border-b">
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 pr-4 leading-tight">
                  {modalContent.title}
                </h2>
                <button
                  onClick={closeModal}
                  className="text-gray-400 hover:text-gray-600 text-2xl sm:text-3xl font-bold p-2 hover:bg-gray-100 rounded-full transition-colors flex-shrink-0"
                >
                  ×
                </button>
              </div>
              <div
                className="prose prose-sm sm:prose-base lg:prose-lg max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: modalContent.content }}
              />
              <div className="mt-8 flex justify-end sticky bottom-0 bg-white pt-4 border-t">
                <button
                  onClick={closeModal}
                  className="bg-blue-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charity Donation Section - Standard Layout */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              🤝 Support Education for All
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Help us provide free tutoring to disadvantaged students across the
              UK and internationally
            </p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto mt-3">
              Supporting vulnerable learners in Morocco (Fez), expanding to
              Gaza, Africa, and underserved communities worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">
                Make a Difference Today
              </h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£10 provides one hour of free tutoring</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£50 supports a student for one week</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>£200 funds a month of comprehensive support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3">✓</span>
                  <span>100% of donations go directly to student support</span>
                </li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-lg">
              <h4 className="text-xl font-bold mb-6 text-center">
                Choose Your Donation
              </h4>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <Button
                  className="h-16 text-lg font-bold bg-blue-500 hover:bg-blue-600"
                  onClick={() => handleDonationClick(10)}
                >
                  £10
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-green-500 hover:bg-green-600"
                  onClick={() => handleDonationClick(25)}
                >
                  £25
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-purple-500 hover:bg-purple-600"
                  onClick={() => handleDonationClick(50)}
                >
                  £50
                </Button>
                <Button
                  className="h-16 text-lg font-bold bg-red-500 hover:bg-red-600"
                  onClick={() => handleDonationClick(100)}
                >
                  £100
                </Button>
              </div>
              <Button
                className="w-full h-12 bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white font-bold"
                onClick={() => handleDonationClick("custom")}
              >
                Custom Amount
              </Button>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Secure donation powered by Stripe. Tax-deductible in the UK.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Charity Donation Modal */}
      <CharityDonation
        isOpen={showDonationModal}
        onClose={() => setShowDonationModal(false)}
      />

      {/* Subscription Payment Modal */}
      <SubscriptionPayment
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        userId="guest-user"
      />

      {/* Main Footer with Little Learners Tab */}
      <MainFooter />
    </div>
  );
};
