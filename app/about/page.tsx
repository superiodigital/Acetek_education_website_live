import type { Metadata } from "next";
import { AboutUs } from "../components/AboutSections";
import { FinalCta, PageHero } from "../components/sections";
import { pages } from "../data/content";

export const metadata: Metadata = {
  title: pages.about.metaTitle,
  description: pages.about.metaDescription,
};

export default function AboutPage() {
  const { title, lede } = pages.about;

  return (
    <>
      <PageHero title={title} lede={lede} />
      <AboutUs />
      <FinalCta />
    </>
  );
}
