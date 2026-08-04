import type { Metadata } from 'next';
import { Enquiry } from '../components/Enquiry';
import { Faq } from '../components/Faq';
import { PageHero } from '../components/sections';
import { faqsFor, pages } from '../data/content';

export const metadata: Metadata = {
  title: pages.enquire.metaTitle,
  description: pages.enquire.metaDescription,
};

export default function EnquirePage() {
  const { title, lede } = pages.enquire;

  return (
    <>
      <PageHero title={title} lede={lede} />
      <Enquiry />
      <Faq items={faqsFor('enquire')} title="Before you get in touch" />
    </>
  );
}
