import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetail } from "../../components/CourseSections";
import { HotelProgramme } from "../../components/HotelProgramme";
import { PageHero } from "../../components/sections";
import { programmes } from "../../data/content";

/* Both programmes are known at build time, so every detail page prerenders. */
export function generateStaticParams() {
  return programmes.map((course) => ({ slug: course.slug }));
}

/**
 * Next 16 hands `params` to pages as a Promise — it must be awaited before its
 * properties are read.
 */
type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = programmes.find((c) => c.slug === slug);

  if (!course) return { title: "Programme not found — AceTek Education" };

  return {
    title: `${course.title} — AceTek Education`,
    description: course.desc,
  };
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = programmes.find((c) => c.slug === slug);

  /* Renders the 404 page for any slug that isn't a real programme. */
  if (!course) notFound();

  /* Hotel Management follows its own source document section for section. */
  if (course.variant === "hotel") return <HotelProgramme />;

  return (
    <>
      <PageHero
        eyebrow={course.kicker}
        title={course.title}
        lede={course.desc}
      />
      <CourseDetail course={course} />
    </>
  );
}
