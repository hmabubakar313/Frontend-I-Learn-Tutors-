import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FloatingSocialButton from "@/components/FloatingSocialButton";
import MainFooter from "@/pages/LandingPage/components/MainFooter";
import Header from "@/components/Navigation/Navbar";
import { useLanguage } from "@/contexts/LanguageContext";
import { useRedirectBasedOnRole } from "@/hooks/useRedirectBasedOnRole";
import AboutSection from "./components/AboutSection";
import CharityImpact from "./components/CharityImpact";
import ChildServices from "./components/ChildServices";
import UKCurriculumSection from "./components/CurriculumSection";
import Hero from "./components/Hero";
import PracticeSection from "./components/PracticeSection";
import CharityDonation from "./components/CharityDonation/CharityDonation";
import CTASection from "./components/CTASection";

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
      <PracticeSection/>

      {/* Charity Donation Section */}
      <CharityDonation/>

      {/* CTA Section */}
      <CTASection/>

      {/* Main Footer with Little Learners Tab */}
      <MainFooter />
    </div>
  );
};
