import type { Metadata } from "next";
import { AiVisual } from "../components/AiVisual";
import { Faq } from "../components/Faq";
import { FinalCta, PageHero, WhyAI } from "../components/sections";
import { AiInProgrammes, IndustriesGrid } from "../components/WhyAiSections";
import { faqsFor, pages } from "../data/content";

export const metadata: Metadata = {
  title: pages.whyAi.metaTitle,
  description: pages.whyAi.metaDescription,
};

export default function WhyAiPage() {
  const { title, lede } = pages.whyAi;

  return (
    <>
      {/* Light variant: this is the one route whose banner sits directly above
          a dark band, and two navies stacked read as a single slab. No eyebrow
          either — the band below opens with the same "Why Learn AI" label. */}
      <PageHero
        title={title}
        lede={lede}
        variant="light"
        visual={<AiVisual />}
      />
      {/* Marquee suppressed here — IndustriesGrid renders the same ten
          industries in a form that can actually be read. */}
      <WhyAI showIndustries={false} showLede={false} />
      <IndustriesGrid />
      <AiInProgrammes />
      <Faq items={faqsFor("whyAi")} title="Questions about AI in our courses" />
      <FinalCta />
    </>
  );
}
