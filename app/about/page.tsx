import type { Metadata } from "next";
import {
  AboutIntro,
  AboutUs,
  Certifications,
  Facilities,
  OverseasCentre,
  Story,
  Team,
  VisionMission,
  WelcomeMessage,
} from "../components/AboutSections";
import { FinalCta } from "../components/sections";
import { pages } from "../data/content";

export const metadata: Metadata = {
  title: pages.about.metaTitle,
  description: pages.about.metaDescription,
};

/**
 * Nav and Footer come from app/layout.tsx and are deliberately not rendered
 * here — the source draft included both, which would have duplicated them.
 *
 * The generic About/WhyChoose/CampusFilm/StudentWork sections this route used
 * previously are replaced by the supplied About content; they remain in use on
 * the homepage.
 */
export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <AboutUs />
      <Story />
      <VisionMission />
      <WelcomeMessage />
      <Facilities />
      <Team />
      <Certifications />
      <OverseasCentre />
      <FinalCta />
    </>
  );
}
