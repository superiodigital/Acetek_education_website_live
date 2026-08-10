import { Hero } from "./components/Hero";
import {
  About,
  CampusFilm,
  FinalCta,
  StudentWork,
  JourneyRail,
  Programmes,
  WhyAI,
  WhyChoose,
} from "./components/sections";

/**
 * Homepage: an overview that links out to the dedicated routes. Traineeships,
 * careers, projects, the FAQ and the enquiry form each live on their own page
 * now, so this stays a summary rather than the whole site in one scroll.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <JourneyRail />
      <About />
      <WhyChoose />
      <Programmes />
      <WhyAI />
      {/* <CampusFilm /> */}
      <StudentWork />
      <FinalCta />
    </>
  );
}
