import { Box } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useTranslation } from "react-i18next";
import { useRedirectBasedOnRole } from "@/hooks/useRedirectBasedOnRole";
import About from "./About";
import ChildrenLearning from "./ChildrenLearning";
import EducationSummary from "./EducationSummary";
import FAQs from "./FAQs";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import LearningJourney from "./LearningJourney";
import MissionHighlights from "./MissionHighlights";
import NationalCurriculum from "./NationalCurriculum";
import ParentFeedback from "./ParentFeedback";
import PracticeSessions from "./PracticeSessions";

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  useTranslation(["landing"]);

  const { isLoading } = useRedirectBasedOnRole();

  if (isLoading) return <div>Loading...</div>;

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        bgcolor: "#fef2e9",
        pt: "20px",
      }}
    >
      <Header />
      <Hero />
      <MissionHighlights />
      <About />
      <LearningJourney />
      <NationalCurriculum />
      <PracticeSessions />
      <EducationSummary />
      <ParentFeedback />
      <FAQs />
      <ChildrenLearning />
      <Footer />
    </Box>
  );
}
