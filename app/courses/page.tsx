import type { Metadata } from "next";
import { CourseList, LearningApproach } from "../components/CourseSections";
import { Faq } from "../components/Faq";
import { FinalCta, JourneyRail, PageHero } from "../components/sections";
import { faqsFor, pages } from "../data/content";

export const metadata: Metadata = {
  title: pages.courses.metaTitle,
  description: pages.courses.metaDescription,
};

/**
 * Uses CourseList rather than the homepage's Programmes section: the cards here
 * link through to /courses/[slug] and preview the curriculum instead of dumping
 * every topic inline.
 */
export default function CoursesPage() {
  const { title, lede } = pages.courses;

  return (
    <>
      <PageHero title={title} lede={lede} />
      <CourseList />
      <LearningApproach />
      <JourneyRail />
      <Faq
        items={faqsFor("courses")}
        title="Questions about our programmes"
      />
      <FinalCta />
    </>
  );
}
