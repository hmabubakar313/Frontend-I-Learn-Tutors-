import {
  Baby,
  BookOpen,
  Clock,
  CreditCard,
  Download,
  Facebook,
  FileText,
  Gift,
  Globe,
  GraduationCap,
  Heart,
  HelpCircle,
  Instagram,
  Mail,
  MapPin,
  Music,
  Phone,
  Printer,
  Shield,
  Star,
  Twitter,
  Users,
  Youtube,
} from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";

const MainFooter = () => {
  const navigate = useNavigate();
  const [donationAmount, setDonationAmount] = useState(10);

  const handleDonation = async (amount) => {
    console.log("🎯 Donation clicked! Amount:", amount);

    // Validate amount
    if (!amount || amount < 1) {
      alert("Please enter a valid donation amount (minimum £1)");
      return;
    }

    try {
      console.log(
        "📡 Making API call to:",
        `${BACKEND_URL}/donations/create-payment`,
      );

      const response = await fetch(`${BACKEND_URL}/donations/create-payment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amount,
          currency: "gbp",
          donation_type: "education_support",
          donor_message: "Supporting education for all",
          success_url: window.location.origin + "/donation-success",
          cancel_url: window.location.origin + "/",
        }),
      });

      console.log("📋 Response status:", response.status);

      if (response.ok) {
        const data = await response.json();
        console.log("✅ Response data:", data);

        if (data.success && data.checkout_url) {
          console.log("🚀 Redirecting to Stripe:", data.checkout_url);
          // IMMEDIATE redirect to Stripe
          window.location.href = data.checkout_url;
        } else {
          console.error("❌ No checkout URL in response:", data);
          throw new Error("No checkout URL received from payment system");
        }
      } else {
        const errorData = await response.text();
        console.error("❌ API Error:", response.status, errorData);
        throw new Error(
          `Payment API returned ${response.status}: ${errorData}`,
        );
      }
    } catch (error) {
      console.error("💥 Donation error:", error);

      // Show user-friendly error message
      alert(
        `Payment system error: ${error.message}\n\nPlease try again or contact support.`,
      );

      // Optional: Fallback redirect for immediate testing
      console.log("🔄 Using fallback redirect for immediate testing");
      window.location.href = `${BACKEND_URL}/donations/quick-donate?amount=${amount}`;
    }
  };

  const quickActions = [
    {
      id: "little-learners",
      title: "Little Learners",
      subtitle: "FREE Ages 3-5",
      description: "Unlimited printable worksheets for early learners",
      icon: <Baby className="w-8 h-8" />,
      color: "bg-pink-500",
      textColor: "text-pink-600",
      bgLight: "bg-pink-50",
      borderColor: "border-pink-200",
      path: "/auth",
      badge: "FREE",
      badgeColor: "bg-green-500",
    },
    {
      id: "unlimited-worksheets",
      title: "Unlimited Worksheets",
      subtitle: "All Grades K-12",
      description: "Complete curriculum-aligned printable collection",
      icon: <GraduationCap className="w-8 h-8" />,
      color: "bg-blue-500",
      textColor: "text-blue-600",
      bgLight: "bg-blue-50",
      borderColor: "border-blue-200",
      path: "/auth",
      badge: "PREMIUM",
      badgeColor: "bg-blue-500",
    },
    {
      id: "printable-worksheets",
      title: "Visual Learning",
      subtitle: "Interactive",
      description:
        "Visual learning worksheets with actual images and exercises",
      icon: <Printer className="w-8 h-8" />,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgLight: "bg-purple-50",
      borderColor: "border-purple-200",
      path: "/auth",
      badge: "NEW",
      badgeColor: "bg-purple-500",
    },
  ];

  const footerLinks = {
    "Learning Resources": [
      {
        name: "Little Learners (3-5) - FREE",
        path: "/student/printables?category=little-learners",
        free: true,
        featured: true,
      },
      {
        name: "Printable Worksheets",
        path: "/student/printables",
        featured: true,
      },
      { name: "Primary Worksheets", path: "/student/printables?level=primary" },
      {
        name: "Secondary Resources",
        path: "/student/printables?level=secondary",
      },
      { name: "A-Level Materials", path: "/student/printables?level=a-level" },
      {
        name: "Science Experiments",
        path: "/student/visual-learning?category=science",
      },
      { name: "Interactive Videos", path: "/student/visual-learning" },
    ],
    "Tutoring Services": [
      { name: "Find Tutors", path: "/student/find-tutors" },
      { name: "Live Video Calls", path: "/student/video-call" },
      { name: "AI Tutor 24/7", path: "/student/ai-tutor" },
      {
        name: "Assignment Help",
        path: "/student/ai-tutor?tab=assignment-help",
      },
      { name: "Become a Tutor", path: "/tutor/apply" },
      { name: "Tutor Dashboard", path: "/tutor/dashboard" },
    ],
    Platform: [
      {
        name: "Little Learners (3-5) - FREE",
        path: "/student/printables?category=little-learners",
        free: true,
        featured: true,
      },
      { name: "Student Dashboard", path: "/student" },
      {
        name: "Printable Worksheets",
        path: "/student/printables",
        featured: true,
      },
      { name: "Subscription Plans", path: "/student/subscriptions" },
      { name: "Payment History", path: "/student/payments" },
      { name: "Download Mobile App", path: "/mobile-app" },
      { name: "Help Centre", path: "/help" },
      { name: "Contact Support", path: "/support" },
    ],
    Company: [
      { name: "About I Learn Tutors", path: "/about" },
      { name: "Our Mission", path: "/mission" },
      { name: "Careers", path: "/careers" },
      { name: "Press & Media", path: "/press" },
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
    ],
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {/* Featured Footer Tabs - Above Main Footer */}
      <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              🎯 Quick Access Learning Hub
            </h2>
            <p className="text-pink-100 text-lg">
              Instant access to worksheets, activities, and learning resources
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => (
              <Card
                key={action.id}
                className={`${action.bgLight} ${action.borderColor} border-2 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105`}
                onClick={() => navigate(action.path)}
              >
                <CardContent className="p-6 text-center">
                  <div className="relative">
                    <div
                      className={`${action.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white shadow-lg`}
                    >
                      {action.icon}
                    </div>
                    <Badge
                      className={`absolute -top-2 -right-8 ${action.badgeColor} text-white`}
                    >
                      {action.badge}
                    </Badge>
                  </div>

                  <h3 className={`text-xl font-bold ${action.textColor} mb-1`}>
                    {action.title}
                  </h3>
                  <p className="text-sm font-semibold text-gray-600 mb-2">
                    {action.subtitle}
                  </p>
                  <p className="text-sm text-gray-600 mb-4">
                    {action.description}
                  </p>

                  <Button
                    className={`w-full ${action.color} hover:opacity-90 text-white font-semibold`}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(action.path);
                    }}
                  >
                    {action.id === "little-learners" ? (
                      <>
                        <Gift className="w-4 h-4 mr-2" />
                        Access FREE Now
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        Explore Now
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <img
                src="/logo.png"
                alt="I Learn Tutors"
                className="h-10 w-10 bg-white rounded-lg p-1"
                onError={(e) => {
                  e.target.src = "/ilearn-tutors-logo.png";
                }}
              />
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                I Learn Tutors
              </h3>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Empowering learners worldwide with comprehensive educational
              resources, expert tutoring, and innovative learning technologies.
            </p>

            {/* Social Media */}
            <div className="flex flex-wrap gap-3 mb-4">
              {[
                {
                  icon: <Facebook className="w-4 h-4" />,
                  url: "https://www.facebook.com/share/16YRsk6iyV/",
                },
                {
                  icon: <Twitter className="w-4 h-4" />,
                  url: "https://twitter.com/ilearnttutors",
                },
                {
                  icon: <Instagram className="w-4 h-4" />,
                  url: "https://www.instagram.com/ilearn.tutors?igsh=Zjl4dWJta29tODF6",
                },
                {
                  icon: <Youtube className="w-4 h-4" />,
                  url: "https://youtube.com/ilearnttutors",
                },
                {
                  icon: <Music className="w-4 h-4" />,
                  url: "https://www.tiktok.com/@i.learn.tutors?_t=ZN-8xhPhEWexWh&_r=1",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-2 rounded-lg transition-colors flex-shrink-0"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="lg:col-span-1">
              <h4 className="text-lg font-semibold text-white mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-white text-sm transition-colors flex items-center"
                    >
                      {link.name}
                      {link.free && (
                        <Badge className="ml-2 bg-green-500 text-white text-xs">
                          FREE
                        </Badge>
                      )}
                      {link.featured && !link.free && (
                        <Badge className="ml-2 bg-blue-500 text-white text-xs">
                          NEW
                        </Badge>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-center space-x-3">
              <Mail className="w-5 h-5 text-blue-400" />
              <div>
                <p className="font-medium">General Enquiries</p>
                <p className="text-gray-300 text-sm">
                  support@ilearn-tutor.com
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-green-400" />
              <div>
                <p className="font-medium">Business Hours</p>
                <p className="text-gray-300 text-sm">
                  24/7 - International Tutors Available
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Educational Content Highlights */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center justify-center md:justify-start gap-2">
                <Star className="w-5 h-5 text-purple-400" />
                Professional Educational Content
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Every worksheet is uniquely created to match British curriculum
                standards. Our system creates personalized learning materials
                that adapt to different learning styles and abilities.
              </p>
            </div>

            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center justify-center md:justify-start gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Free & Premium Options
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Little Learners (EYFS) worksheets are completely free for all
                families. Premium worksheets covering all keystages are
                available with our subscription plans.
              </p>
            </div>
          </div>

          {/* Key Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                British Curriculum
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Users className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                All Ages (3-18+)
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Download className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                Instant Download
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                Premium Quality
              </p>
            </div>
          </div>
        </div>

        {/* Educational Content Highlights */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center justify-center md:justify-start gap-2">
                <Star className="w-5 h-5 text-purple-400" />
                Professional Educational Content
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Every worksheet is uniquely created to match British curriculum
                standards. Our system creates personalized learning materials
                that adapt to different learning styles and abilities.
              </p>
            </div>

            <div className="text-center md:text-left">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center justify-center md:justify-start gap-2">
                <Heart className="w-5 h-5 text-pink-400" />
                Free & Premium Options
              </h4>
              <p className="text-gray-300 leading-relaxed">
                Little Learners (EYFS) worksheets are completely free for all
                families. Premium worksheets covering all keystages are
                available with our subscription plans.
              </p>
            </div>
          </div>

          {/* Key Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                British Curriculum
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Users className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                All Ages (3-18+)
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Download className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                Instant Download
              </p>
            </div>
            <div className="text-center p-4 bg-white/10 rounded-lg">
              <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-300">
                Premium Quality
              </p>
            </div>
          </div>
        </div>

        {/* Donation Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-2xl p-6 text-center">
            <h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-center">
              <Heart className="w-6 h-6 mr-2 text-pink-400" />
              Support Education for All
            </h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Help us provide free educational resources to underserved
              communities. Your donation makes quality education accessible to
              everyone.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {[5, 10, 25, 50].map((amount) => (
                <Button
                  key={amount}
                  onClick={() => handleDonation(amount)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    donationAmount === amount
                      ? "bg-pink-500 text-white"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  £{amount}
                </Button>
              ))}
            </div>

            <div className="flex justify-center items-center space-x-4 mb-4">
              <span className="text-gray-300">Custom amount:</span>
              <input
                type="number"
                min="1"
                value={donationAmount}
                onChange={(e) => setDonationAmount(Number(e.target.value))}
                className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white w-20 text-center"
              />
              <Button
                onClick={() => handleDonation(donationAmount)}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white px-8 py-2"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Donate Now
              </Button>
            </div>

            <div className="flex justify-center items-center space-x-4 text-sm text-gray-400">
              <div className="flex items-center">
                <Shield className="w-4 h-4 mr-1" />
                Secure payment
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1" />
                Tax deductible
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-gray-400 text-sm">
              © 2025 I Learn Tutors. All rights reserved. Empowering education
              worldwide.
            </p>
            <div className="flex items-center mt-2 text-gray-400 text-xs">
              <span>In partnership with</span>
              <div className="ml-2 flex items-center bg-white rounded px-2 py-1">
                <span className="text-green-600 font-bold text-sm">
                  🌳 Oak National Academy
                </span>
              </div>
            </div>
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MainFooter;
