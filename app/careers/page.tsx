import type { Metadata } from 'next';
import { Faq } from '../components/Faq';
import {
  Careers,
  FinalCta,
  PageHero,
  Projects,
  SuccessStories,
} from '../components/sections';
import { faqsFor, pages } from '../data/content';

export const metadata: Metadata = {
  title: pages.careers.metaTitle,
  description: pages.careers.metaDescription,
};

export default function CareersPage() {
  const { title, lede } = pages.careers;

  return (
    <>
      <PageHero title={title} lede={lede} />
      <Careers />
      <Projects />
      <SuccessStories />
      <Faq
        items={faqsFor('careers')}
        title="Questions about where this leads"
      />
      <FinalCta />
    </>
  );
}
