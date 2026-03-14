import FloatingSocialButton from "@/components/FloatingSocialButton";
import Header from "@/components/Navigation/Navbar";
import { useRedirectBasedOnRole } from "@/hooks/useRedirectBasedOnRole";
import MainFooter from "@/pages/LandingPage/components/MainFooter";
import AboutSection from "./components/AboutSection";
import CharityDonation from "./components/CharityDonation/CharityDonation";
import CharityImpact from "./components/CharityImpact";
import ChildServices from "./components/ChildServices";
import CTASection from "./components/CTASection";
import UKCurriculumSection from "./components/CurriculumSection";
import Hero from "./components/Hero";
import PracticeSection from "./components/PracticeSection";

export default function LandingPage() {
  const { isLoading } = useRedirectBasedOnRole();

  if (isLoading) return <div>Loading...</div>;

  return <LandingPageUI />;
}

const LandingPageUI = () => {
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
      <PracticeSection />

      {/* Charity Donation Section */}
      <CharityDonation />

      {/* CTA Section */}
      <CTASection />

      {/* Main Footer with Little Learners Tab */}
      <MainFooter />
    </div>
  );
};
