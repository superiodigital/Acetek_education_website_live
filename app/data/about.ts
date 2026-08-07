/**
 * Copy for the /about route, supplied verbatim by the client.
 *
 * NOTE: this describes AceTek College Singapore (founded 2008, baking /
 * hospitality, expanding to India). It does not match
 * AceTek_Education_Website_Content.md, which the rest of the site is built
 * from. Named individuals and the EduTrust certificate number are taken as
 * authoritative and have not been independently verified.
 *
 * `[[ ... ]]` markers are the client's own outstanding TODOs — left visible on
 * purpose so they are not mistaken for finished copy.
 */

export const aboutIntro = {
  eyebrow: "About AceTek",
  titleLead: "A college built on the",
  titleAccent: "floor",
  titleTail: ", not the brochure.",
  lede: "AceTek Education is the Indian training arm of AceTek College, Singapore — delivering the same technology-enabled curriculum that has trained Singapore's food, hospitality and business workforce since 2008, now running at our own campus in India. “Technology-enabled knowledge” isn't our tagline. It's how we work, in Singapore and in India.",
  image: "/media/about-hero.webp",
};

/** `emphasis` marks the milestones drawn with a filled dot. */
export const timeline: {
  year: string;
  title: string;
  copy: string;
  image: string;
  emphasis?: "brand" | "ink";
}[] = [
  {
    year: "2008",
    title: "Born as Cerealtech (CSBT)",
    copy: "A corporate training house for baking-supplies manufacturers across the region — refining industrial processes for higher yield and consistent quality. That discipline shaped us.",
    image: "/media/about/timeline-2008.svg",
  },
  {
    year: "2020",
    title: "New home, new name",
    copy: "New management moved the school to Bukit Merah Central and widened the offering. With the move came a new name: AceTek Education — a nod to the technology underpinning our work.",
    image: "/media/about/timeline-2020.svg",
  },
  {
    year: "2024",
    title: "EduTrust Provisional + first international cohort",
    copy: "Our Singapore campus earns Provisional certification and welcomes its first international cohort.",
    image: "/media/about/timeline-2024.svg",
  },
  {
    year: "2025",
    title: "4-year EduTrust certification",
    copy: "AceTek College Singapore earns the strongest quality-assurance signal in Singapore's private education sector — the standard AceTek Education now carries to India.",
    image: "/media/about/timeline-2025.svg",
    emphasis: "brand",
  },
  {
    year: "2026",
    title: "AceTek Education opens in India",
    copy: "Our India campus begins running the full 45-programme curriculum — from short courses to postgraduate diplomas — the same standard as our Singapore campus.",
    image: "/media/about/timeline-today.svg",
    emphasis: "ink",
  },
];

export const storyHeading = {
  eyebrow: "Our story",
  title:
    "From a baking-tech lab in Woodlands to an AI-forward college in the city.",
};

export const visionMission = {
  vision: "To be the ace provider of technology-enabled knowledge.",
  mission:
    "To develop and deliver technology-based education and training that equips learners with competitive knowledge and skills for the global workforce.",
};

/** ACE — the initials spell the institution's name. */
export const aceValues = [
  {
    letter: "A",
    title: "Accountability",
    copy: "We answer for our actions and decisions to every stakeholder.",
  },
  {
    letter: "C",
    title: "Creativity",
    copy: "We bring fresh thinking to how we teach and how students learn.",
  },
  {
    letter: "E",
    title: "Excellence",
    copy: "We hold every piece of work to a high standard.",
  },
];

export const welcome = {
  eyebrow: "Welcome message",
  image: "/media/about/md-portrait.svg",
  quote:
    "Whether you're just starting out or advancing a career already underway, you'll find what you need here to make a confident decision.",
  paragraphs: [
    "On behalf of our faculty, staff and Board, I'm glad you're here. This is an exciting season for the College: a renewed vision, a wider range of programmes, and a clear commitment to helping you reskill and upskill for the industries we serve.",
    "Our School of Skills Development focuses on practical, industry-aligned short courses. Our School of Higher Education offers diplomas through to postgraduate diplomas — the same curriculum benchmark as our Singapore campus. We look forward to walking the journey with you.",
  ],
  name: "Sudeep Sreedharan",
  role: "Managing Director",
};

export const facilities = {
  eyebrow: "Facilities",
  title: "Where you'll learn.",
  lede: "Two campuses built for hands-on training — production kitchens and pastry stations, digital-marketing labs, and hospitality service spaces, all a short walk from an MRT.",
  images: [
    { src: "/media/about/facility-1.svg", alt: "Production kitchen" },
    { src: "/media/about/facility-2.svg", alt: "Pastry station" },
    { src: "/media/about/facility-3.svg", alt: "Digital marketing lab" },
    { src: "/media/about/facility-4.svg", alt: "Hospitality service space" },
    { src: "/media/about/facility-5.svg", alt: "Classroom" },
  ],
  campusName: "AceTek Education — India campus",
  campusDetail:
    "[[Campus address to be confirmed]], India. Built for hands-on training in the same disciplines as our Singapore campus.",
};

export const teamTabs = [
  { key: "management", label: "Management" },
  { key: "academic", label: "Academic Board" },
  { key: "exam", label: "Examination Board" },
] as const;

export type TeamTabKey = (typeof teamTabs)[number]["key"];

export const teamGroups: Record<
  TeamTabKey,
  { name: string; role: string; image: string }[]
> = {
  management: [
    {
      name: "Sudeep Sreedharan",
      role: "Managing Director",
      image: "/media/about/team-sudeep.svg",
    },
    {
      name: "Azmi Danial",
      role: "Head, Quality Assurance",
      image: "/media/about/team-azmi.svg",
    },
    {
      name: "Joyce Soh",
      role: "Head, Operations",
      image: "/media/about/team-joyce.svg",
    },
    {
      name: "Yoga Prabhu Sukumar",
      role: "Head, Academic",
      image: "/media/about/team-yoga.svg",
    },
  ],
  academic: [
    {
      name: "Seow Thiam Beng",
      role: "Chairman, Academic Board",
      image: "/media/about/team-seow.svg",
    },
    {
      name: "Azmi Danial",
      role: "Academic Board",
      image: "/media/about/team-azmi.svg",
    },
    {
      name: "Yoga Prabhu Sukumar",
      role: "Academic Board",
      image: "/media/about/team-yoga.svg",
    },
    {
      name: "Pushpanathan Veerasamy",
      role: "Academic Board",
      image: "/media/about/team-pushpa.svg",
    },
  ],
  exam: [
    {
      name: "Azmi Danial",
      role: "Chairman, Examination Board",
      image: "/media/about/team-azmi.svg",
    },
    {
      name: "Seow Thiam Beng",
      role: "Examination Board",
      image: "/media/about/team-seow.svg",
    },
    {
      name: "Yoga Prabhu Sukumar",
      role: "Examination Board",
      image: "/media/about/team-yoga.svg",
    },
    {
      name: "Pushpanathan Veerasamy",
      role: "Examination Board",
      image: "/media/about/team-pushpa.svg",
    },
  ],
};

export const certifications = [
  {
    tag: "SG",
    title: "Backed by an EduTrust-certified college",
    detail:
      "AceTek College, Singapore holds a 4-year EduTrust certification (Cert. No. EDU-2-2166) — the standard AceTek Education is built on.",
  },
  {
    tag: "IND",
    title: "Registered in India",
    detail:
      "[[Insert India regulatory/accreditation details — e.g. state skill mission, AICTE/UGC affiliation, or NSDC partnership.]]",
  },
  {
    tag: "CUR",
    title: "Singapore-standard curriculum",
    detail:
      "Every programme mirrors the curriculum, assessment standard and course structure delivered in Singapore.",
  },
  {
    tag: "2026",
    title: "Now enrolling",
    detail: "All 45 programmes are open for enrolment at our India campus.",
  },
];

export const overseas = {
  eyebrow: "Our Singapore roots",
  title: "Backed by AceTek College, Singapore.",
  copy: "AceTek Education operates under the same academic governance as AceTek College in Singapore, an EduTrust-certified institution training since 2008. Our India campus is opening this year, delivering the identical curriculum standard locally. [[Confirm the India entity's exact legal/regulatory relationship to the Singapore college.]]",
  ctaLabel: "Visit our Singapore campus site",
  /* No destination was supplied — points at the enquiry route until one is. */
  ctaHref: "/enquire",
  image: "/media/about/overseas-centre.svg",
};
