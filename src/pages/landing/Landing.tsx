import { Box } from "@mui/material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRedirectBasedOnRole } from "@/hooks/useRedirectBasedOnRole";
import About from "./About";
import EducationSummary from "./EducationSummary";
import Header from "./Header";
import Hero from "./Hero";
import LearningJourney from "./LearningJourney";
import MissionHighlights from "./MissionHighlights";
import NationalCurriculum from "./NationalCurriculum";
import PracticeSessions from "./PracticeSessions";

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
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
      {Array.from({ length: 8 }).map((_, idx) => (
        <PlaceholderContent key={idx} />
      ))}
    </Box>
  );
}

function PlaceholderContent() {
  return (
    <Box sx={{ maxWidth: 600, mx: "auto", my: 4, px: 2 }}>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        obcaecati dolores asperiores sunt. Laudantium labore et officia libero.
        Hic quos quam unde eius omnis asperiores eaque deleniti? Adipisci,
        quibusdam accusantium!
      </p>
    </Box>
  );
}
