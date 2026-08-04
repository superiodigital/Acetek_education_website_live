import type { Metadata } from 'next';
import { Faq } from '../components/Faq';
import { FinalCta, PageHero, Traineeships } from '../components/sections';
import { faqsFor, pages } from '../data/content';

export const metadata: Metadata = {
  title: pages.traineeships.metaTitle,
  description: pages.traineeships.metaDescription,
};

export default function TraineeshipsPage() {
  const { title, lede } = pages.traineeships;

  return (
    <>
      <PageHero title={title} lede={lede} />
      <Traineeships />
      <Faq
        items={faqsFor('traineeships')}
        title="Questions about traineeships"
        tone="muted"
      />
      <FinalCta />
    </>
  );
}
