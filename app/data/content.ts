/**
 * Site copy for AceTek Education.
 * Transcribed verbatim from content.md so the markdown stays the single source of truth for wording.
 */

import type { IconName } from "../components/Icons";

/** Single source of truth for every internal path. */
export const routes = {
  home: "/",
  about: "/about",
  courses: "/courses",
  whyAi: "/why-ai",
  traineeships: "/traineeships",
  careers: "/careers",
  blog: "/blog",
  enquire: "/enquire",
} as const;

export const navLinks = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Courses", href: routes.courses },
  { label: "Why AI", href: routes.whyAi },
  { label: "Traineeships", href: routes.traineeships },
  { label: "Careers", href: routes.careers },
  { label: "Blog", href: routes.blog },
] as const;

/** Banner copy and <head> metadata for each non-home route. */
export const pages = {
  about: {
    eyebrow: "About Us",
    title: "A specialist institute for the digital economy",
    lede: "AceTek Education believes education should prepare learners for the future — not the past.",
    metaTitle: "About Us — AceTek Education",
    metaDescription:
      "AceTek Education specialises in practical, career-focused training that combines technical knowledge, Artificial Intelligence and workplace experience.",
  },
  courses: {
    eyebrow: "Courses",
    title: "Programmes built for the jobs employers are hiring for",
    lede: "Practical, industry-focused programmes combining classroom training, AI tools, real business projects and workplace learning.",
    metaTitle: "Courses — AceTek Education",
    metaDescription:
      "AI-Assisted Web Development, AI-Assisted Digital Marketing and the Certificate leading to Diploma in Hotel Management — curriculum, who each programme suits, and how learning is delivered.",
  },
  whyAi: {
    eyebrow: "Why Learn AI",
    title: "Artificial Intelligence is changing how businesses operate",
    lede: "Employers increasingly seek professionals who understand how to use AI responsibly and effectively.",
    metaTitle: "Why Learn AI — AceTek Education",
    metaDescription:
      "How AI raises productivity, decision-making and creativity, the industries already using it, and why it future-proofs your career.",
  },
  traineeships: {
    eyebrow: "Traineeships",
    title: "From the classroom into the workplace",
    lede: "Our traineeship programmes bridge the gap between education and employment.",
    metaTitle: "Traineeships — AceTek Education",
    metaDescription:
      "Structured on-the-job learning that lets AceTek learners apply their skills in a real workplace environment.",
  },
  careers: {
    eyebrow: "Career Opportunities",
    title: "Career pathways after AceTek",
    lede: "Technology companies, digital agencies, start-ups, SMEs, e-commerce businesses — and their own ventures.",
    metaTitle: "Career Opportunities — AceTek Education",
    metaDescription:
      "Career pathways in technology, digital marketing, business and freelancing for AceTek Education graduates.",
  },
  blog: {
    eyebrow: "Blog",
    title: "Latest Articles",
    lede: "Writing on AI, web development and digital marketing from the AceTek Education team.",
    metaTitle: "Blog — AceTek Education",
    metaDescription:
      "Articles on AI, web development and digital marketing from AceTek Education.",
  },
  enquire: {
    eyebrow: "Contact Us",
    title: "Talk to our team",
    lede: "Whether you are interested in our programmes, traineeships or partnerships, our team is ready to assist.",
    metaTitle: "Contact Us — AceTek Education",
    metaDescription:
      "Enquire about AceTek Education programmes, traineeships and partnerships. Email info@acetekedu.com or send us a message.",
  },
} as const;

export const hero = {
  eyebrow: "AI-Integrated Curriculum · Practical Training",
  tagline: "Learn • Build • Experience • Succeed",
  /**
   * Preview cards in the hero's lower-right corner. Each `image` is optional —
   * drop the file in public/ and it appears; until then the card shows the
   * midnight-navy surface with its label, which is a valid state.
   */
  cards: [
    {
      title: "Web Development",
      sub: "Build with AI-powered tools",
      image: "/media/card-web.webp",
    },
    {
      title: "Digital Marketing",
      sub: "Campaigns that perform",
      image: "/media/card-marketing.webp",
    },
    {
      title: "Traineeships",
      sub: "Real workplace experience",
      image: "/media/card-traineeship.webp",
    },
  ],
  /* Sample student briefs typed into the hero composer. */
  briefs: [
    "Build a responsive website for a modern business — mobile-first, fast, and ready to rank.",
    "Plan a 30-day social campaign for a new cafe, with AI-assisted content and SEO keywords.",
    "Rebuild my portfolio site in WordPress and optimise it for search.",
  ],
  outputChips: [
    { label: "Responsive Design", gold: false },
    { label: "Prompt Engineering", gold: false },
    { label: "AI Coding Tools", gold: true },
    { label: "SEO", gold: false },
    { label: "Website Deployment", gold: false },
    { label: "Portfolio Piece", gold: true },
  ],
  assurances: [
    "No prior experience needed",
    "Project-based learning",
    "Traineeship pathway",
  ],
} as const;

/**
 * Homepage hero slides. All copy is drawn from the content markdown — slide 1
 * is the hero banner, 2 and 3 are the two programmes, 4 is traineeships.
 * `accent` is the phrase set in gold within the headline.
 */
export const heroSlides: {
  eyebrow: string;
  titleBefore: string;
  accent: string;
  titleAfter: string;
  lede: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  video: string;
  thumb: { title: string; sub: string; image: string };
}[] = [
  {
    eyebrow: "AI-Integrated Curriculum · Practical Training",
    titleBefore: "Learn AI. Build ",
    accent: "digital skills",
    titleAfter: ". Transform your future.",
    lede: "Master AI-Assisted Web Development and AI-Assisted Digital Marketing through practical, industry-focused training that prepares you for today's digital workplace.",
    ctaLabel: "Explore Courses",
    ctaHref: "/courses",
    image: "/media/hero.webp",
    video: "/media/hero.mp4",
    thumb: {
      title: "Overview",
      sub: "Learn · Build · Experience",
      image: "/media/hero.webp",
    },
  },
  {
    eyebrow: "AI-Assisted Web Development",
    titleBefore: "Become a modern ",
    accent: "web developer",
    titleAfter: " with AI-powered skills.",
    lede: "Design and build modern websites using AI-powered development tools — core HTML, CSS and JavaScript through responsive UI, WordPress, prompt engineering and deployment.",
    ctaLabel: "View programme",
    ctaHref: "/courses/ai-assisted-web-development",
    image: "/media/prog-web.webp",
    video: "/media/prog-web.mp4",
    thumb: {
      title: "Web Development",
      sub: "Build with AI-powered tools",
      image: "/media/card-web.webp",
    },
  },
  {
    eyebrow: "AI-Assisted Digital Marketing",
    titleBefore: "Run smarter ",
    accent: "campaigns",
    titleAfter: " with AI.",
    lede: "Learn how businesses use AI to create smarter and more effective marketing campaigns — SEO, content, automation and analytics, applied to real briefs.",
    ctaLabel: "View programme",
    ctaHref: "/courses/ai-assisted-digital-marketing",
    image: "/media/prog-marketing.webp",
    video: "/media/prog-marketing.mp4",
    thumb: {
      title: "Digital Marketing",
      sub: "Campaigns that perform",
      image: "/media/card-marketing.webp",
    },
  },
];

/** Learn → Build → Experience → Succeed is a genuine sequence, so it is numbered. */
export const journey = [
  {
    n: "01",
    title: "Learn",
    desc: "Classroom training and practical workshops grounded in current industry practice.",
  },
  {
    n: "02",
    title: "Build",
    desc: "Real business projects and case studies, produced with AI-powered tools.",
  },
  {
    n: "03",
    title: "Experience",
    desc: "Structured workplace learning through our traineeship programmes.",
  },
  {
    n: "04",
    title: "Succeed",
    desc: "Graduate with a professional portfolio that demonstrates real capability.",
  },
] as const;

export const values: {
  title: string;
  desc: string;
  icon: IconName;
  wide?: boolean;
}[] = [
  {
    title: "Innovation",
    desc: "Embracing technology to enhance learning.",
    icon: "spark",
  },
  {
    title: "Excellence",
    desc: "Delivering quality education with high professional standards.",
    icon: "star",
  },
  {
    title: "Integrity",
    desc: "Operating with honesty, transparency and accountability.",
    icon: "shield",
  },
  {
    title: "Collaboration",
    desc: "Building strong partnerships with learners and industry.",
    icon: "users",
  },
  {
    title: "Lifelong Learning",
    desc: "Encouraging continuous personal and professional development.",
    icon: "book",
  },
];

export const whyChoose: {
  title: string;
  desc: string;
  icon: IconName;
  featured?: boolean;
}[] = [
  {
    title: "AI-Integrated Learning",
    desc: "Learn how AI enhances productivity, creativity and business innovation.",
    icon: "chip",
  },
  {
    title: "Practical Training",
    desc: "Gain hands-on experience through real projects and industry-standard tools.",
    icon: "wrench",
  },
  {
    title: "Workplace Traineeships",
    desc: "Apply your knowledge through structured on-the-job learning opportunities.",
    icon: "briefcase",
    featured: true,
  },
  {
    title: "Career-Oriented Programmes",
    desc: "Develop job-ready skills aligned with current industry needs.",
    icon: "checkCircle",
  },
  {
    title: "Industry-Relevant Curriculum",
    desc: "Courses are designed to reflect the latest trends and technologies.",
    icon: "chart",
  },
  {
    title: "Professional Portfolio",
    desc: "Graduate with practical projects that demonstrate your capabilities to employers.",
    icon: "doc",
  },
];

export const programmes: {
  kicker: string;
  title: string;
  /**
   * The content markdown describes each programme twice, in different words:
   * `blurb` is the HOME → Our Programmes line, `desc` is the COURSES heading
   * line. Both are reproduced verbatim rather than merged.
   */
  blurb: string;
  desc: string;
  slug: string;
  icon: IconName;
  variant: "web" | "mkt" | "hotel";
  image: string;
  /** Focal point for cropping `image` (CSS object-position). */
  imagePosition?: string;
  /** Roles from the CAREER OPPORTUNITIES section that this programme feeds. */
  careerRoles: string[];
  learn: string[];
  suitableFor: string[];
}[] = [
  {
    kicker: "Programme 01",
    title: "AI-Assisted Web Development",
    blurb:
      "Design and build modern websites using AI-powered development tools.",
    desc: "Become a modern web developer equipped with AI-powered development skills.",
    slug: "ai-assisted-web-development",
    icon: "code",
    variant: "web",
    image: "/media/prog-web.webp",
    careerRoles: [
      "Web Developer",
      "Front-End Developer",
      "Website Administrator",
      "WordPress Developer",
    ],
    learn: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "User Interface Design",
      "User Experience Principles",
      "Website Deployment",
      "WordPress Development",
      "AI Coding Tools",
      "Prompt Engineering",
      "Website Optimisation",
      "Portfolio Development",
    ],
    suitableFor: [
      "Beginners",
      "Career Switchers",
      "Students",
      "Entrepreneurs",
      "Freelancers",
    ],
  },
  {
    kicker: "Programme 02",
    title: "AI-Assisted Digital Marketing",
    blurb:
      "Create and manage digital marketing campaigns using AI to improve performance and productivity.",
    desc: "Learn how businesses use AI to create smarter and more effective marketing campaigns.",
    slug: "ai-assisted-digital-marketing",
    icon: "send",
    variant: "mkt",
    image: "/media/prog-marketing.webp",
    careerRoles: [
      "Digital Marketing Executive",
      "SEO Specialist",
      "SEM Executive",
      "Social Media Executive",
      "Content Marketing Executive",
      "Marketing Automation Executive",
    ],
    learn: [
      "Digital Marketing Fundamentals",
      "SEO",
      "SEM",
      "Social Media Marketing",
      "Content Marketing",
      "Email Marketing",
      "Marketing Automation",
      "AI Content Creation",
      "Google Analytics",
      "Campaign Optimisation",
      "Marketing Strategy",
    ],
    suitableFor: [
      "Marketing Professionals",
      "Business Owners",
      "Fresh Graduates",
      "Sales Professionals",
      "Entrepreneurs",
    ],
  },
  /* Transcribed from Hotel_Management_Website_Content.pdf. */
  {
    kicker: "Programme 03",
    title: "Certificate in Hotel Management leading to Diploma in Hotel Management (E-Learning)",
    blurb:
      "Earn while you learn — build your future in the global hospitality industry.",
    desc: "Designed for aspiring hospitality professionals, this programme combines structured academic learning with hands-on hotel experience. Students can continue their academic studies through e-learning while undergoing practical training.",
    slug: "hotel-management",
    icon: "star",
    variant: "hotel",
    /* Wide thumbnail for cards; the detail page hero uses its own portrait. */
    image: "/media/hotel-thumbnail.webp",
    careerRoles: [
      "Front Office Associate",
      "Guest Relations Associate",
      "Food and Beverage Service Associate",
      "Housekeeping Associate",
      "Hotel Operations Assistant",
      "Hospitality Services Coordinator",
    ],
    learn: [
      "Front Office Operations",
      "Housekeeping Operations",
      "Food and Beverage Service",
      "Hotel Operations and Management",
      "Guest Relations and Customer Service",
      "Hospitality Communication",
      "Professional Grooming and Workplace Etiquette",
      "Fundamentals of Hospitality Business Management",
    ],
    suitableFor: ["Aspiring hospitality professionals"],
  },
];

/**
 * Hotel Management detail page — apart from the internship duration (6 to 9
 * months, changed on request), every string is verbatim from
 * Hotel_Management_Website_Content.pdf, in the PDF's own order. The page
 * component adds no headings or labels of its own.
 */
export const hotelManagementPage = {
  hero: {
    eyebrow: "Hospitality Education",
    title: "Earn While You Learn",
    lede: "Build your future in the global hospitality industry",
    qualification:
      "Certificate in Hotel Management leading to Diploma in Hotel Management (E-Learning)",
    cta: "Enquire Now",
    image: "/media/hotel-thumbnail.webp",
  },
  glance: {
    title: "Learn. Earn. Graduate. Progress.",
    highlights: [
      { value: "INR 9,000", label: "Monthly training stipend" },
      { value: "6–9 months", label: "Internship" },
      { value: "Food & stay", label: "Provided during training" },
      { value: "International Diploma", label: "Upon successful completion" },
    ],
    aboutTitle: "About the programme",
    about:
      "Designed for aspiring hospitality professionals, this programme combines structured academic learning with hands-on hotel experience. Students can continue their academic studies through e-learning while undergoing practical training.",
  },
  journey: {
    eyebrow: "01 / Your Learning Journey",
    title: "How the programme works",
    stages: [
      {
        n: "01",
        title: "Certificate in Hotel Management",
        when: "First 3 months",
        desc: "Develop foundational hospitality knowledge and skills. Commence On-the-Job Training from the first month. Obtain a certificate upon successful completion of this stage.",
      },
      {
        n: "02",
        title: "Diploma in Hotel Management",
        when: "E-Learning",
        desc: "Progress to diploma-level studies while continuing to gain practical hospitality experience. Obtain your diploma upon successful completion of all programme requirements and assessments.",
      },
    ],
    earn: {
      title: "Earn While You Learn",
      lede: "Gain practical experience in a professional hotel environment while pursuing your academic qualification.",
      points: [
        "6 to 9 months internship",
        "Monthly training stipend of INR 9,000",
        "Food and accommodation provided",
        "Exposure to real-world hotel operations",
        "Develop professional and interpersonal skills",
      ],
      image: "/media/hotel-lobby.webp",
    },
  },
  experience: {
    eyebrow: "02 / Programme Experience",
    title: "Build practical hospitality skills",
    learnTitle: "What you will learn",
    learnLede:
      "Explore key areas of hotel management and hospitality operations:",
    learn: [
      "Front Office Operations",
      "Housekeeping Operations",
      "Food and Beverage Service",
      "Hotel Operations and Management",
      "Guest Relations and Customer Service",
      "Hospitality Communication",
      "Professional Grooming and Workplace Etiquette",
      "Fundamentals of Hospitality Business Management",
    ],
    whyTitle: "Why choose this programme?",
    reasons: [
      {
        title: "Earn while studying",
        desc: "Receive a monthly training stipend during practical training.",
      },
      {
        title: "Real-world experience",
        desc: "Gain exposure to professional hotel operations from the first month.",
      },
      {
        title: "Flexible learning",
        desc: "Continue diploma studies through e-learning alongside practical training.",
      },
      {
        title: "International qualification",
        desc: "Work towards a diploma awarded by an overseas educational institution.",
      },
      {
        title: "Global education pathways",
        desc: "Explore further study options in Singapore, Mauritius and Malaysia.",
      },
    ],
  },
  nextStep: {
    eyebrow: "03 / Your Next Step",
    title: "Your gateway to global opportunities",
    lede: "Upon successful completion, explore further education pathways in these destinations.",
    destinations: [
      {
        name: "Singapore",
        desc: "Higher-level hospitality and business qualifications.",
      },
      { name: "Mauritius", desc: "Further study in hospitality and tourism." },
      {
        name: "Malaysia",
        desc: "Academic progression in hospitality and related disciplines.",
      },
    ],
    careerTitle: "Potential career pathways",
    career:
      "Develop foundational skills relevant to hospitality roles such as front office associate, guest relations associate, food and beverage service associate, housekeeping associate, hotel operations assistant and hospitality services coordinator.",
  },
  register: {
    title: "Start your hospitality journey today",
    tagline: "Don’t just study hospitality. Experience it.",
    formTitle: "Register your interest",
    fields: {
      name: "Full name",
      mobile: "Mobile number",
      email: "Email address",
      city: "City / State",
      qualification: "Highest educational qualification",
    },
    submit: "Submit Enquiry",
  },
} as const;

/** From "Learning Approach" in the content markdown — names only, as given. */
export const learningApproach: { title: string; icon: IconName }[] = [
  { title: "Classroom Training", icon: "book" },
  { title: "Practical Workshops", icon: "wrench" },
  { title: "AI Tools", icon: "chip" },
  { title: "Real Business Projects", icon: "briefcase" },
  { title: "Industry Case Studies", icon: "doc" },
  { title: "Workplace Learning", icon: "users" },
];

export const aiBenefits: { title: string; desc: string; icon: IconName }[] = [
  {
    title: "Increase Productivity",
    desc: "Automate repetitive tasks and work more efficiently.",
    icon: "bolt",
  },
  {
    title: "Improve Decision-Making",
    desc: "Use AI insights to support better business decisions.",
    icon: "trend",
  },
  {
    title: "Enhance Creativity",
    desc: "Generate ideas, content and solutions faster.",
    icon: "bulb",
  },
  {
    title: "Future-Proof Your Career",
    desc: "Stay competitive as AI becomes part of every industry.",
    icon: "clock",
  },
];

export const industries = [
  "Marketing",
  "Software Development",
  "Healthcare",
  "Finance",
  "Retail",
  "Hospitality",
  "Logistics",
  "Education",
  "Manufacturing",
  "Professional Services",
] as const;

/**
 * The same ten industries as `industries`, paired with an icon so they can be
 * read as a grid instead of scrolling past in a marquee. The markdown lists
 * names only — no descriptions are invented for them.
 */
export const industriesDetailed: { name: string; icon: IconName }[] = [
  { name: "Marketing", icon: "megaphone" },
  { name: "Software Development", icon: "code" },
  { name: "Healthcare", icon: "shield" },
  { name: "Finance", icon: "trend" },
  { name: "Retail", icon: "briefcase" },
  { name: "Hospitality", icon: "star" },
  { name: "Logistics", icon: "layers" },
  { name: "Education", icon: "book" },
  { name: "Manufacturing", icon: "wrench" },
  { name: "Professional Services", icon: "users" },
];

/**
 * Where AI appears explicitly in each curriculum. Only topics the markdown
 * itself names as AI are listed — nothing is reclassified as "AI" to pad this.
 */
export const aiInProgrammes: {
  slug: string;
  title: string;
  topics: string[];
}[] = [
  {
    slug: "ai-assisted-web-development",
    title: "AI-Assisted Web Development",
    topics: ["AI Coding Tools", "Prompt Engineering"],
  },
  {
    slug: "ai-assisted-digital-marketing",
    title: "AI-Assisted Digital Marketing",
    topics: ["AI Content Creation"],
  },
];

/** Verbatim from the FAQ section of the content markdown. */
export const aiFaq = {
  q: "Will I learn to use AI?",
  a: "Yes. AI is integrated into our curriculum to enhance learning and workplace productivity.",
} as const;

/**
 * The markdown gives traineeships two separate lists — "Benefits" and "What
 * You'll Gain". They were previously merged into one, which dropped four of the
 * six benefits; they are kept distinct here so both survive intact.
 */
export const traineeshipBenefits = [
  "Workplace Experience",
  "Professional Mentoring",
  "Practical Projects",
  "Industry Exposure",
  "Career Development",
  "Employability Skills",
] as const;

export const traineeshipGains = [
  "Real-world confidence",
  "Teamwork experience",
  "Workplace communication",
  "Professional ethics",
  "Problem-solving skills",
  "Industry best practices",
] as const;

export const careerPaths: { group: string; icon: IconName; roles: string[] }[] =
  [
    {
      group: "Technology",
      icon: "monitor",
      roles: [
        "Web Developer",
        "Front-End Developer",
        "Website Administrator",
        "WordPress Developer",
      ],
    },
    {
      group: "Digital Marketing",
      icon: "megaphone",
      roles: [
        "Digital Marketing Executive",
        "SEO Specialist",
        "SEM Executive",
        "Social Media Executive",
        "Content Marketing Executive",
        "Marketing Automation Executive",
      ],
    },
    {
      group: "Business",
      icon: "briefcase",
      roles: [
        "Digital Business Executive",
        "E-Commerce Executive",
        "Digital Transformation Assistant",
        "Customer Experience Executive",
      ],
    },
    {
      group: "Hospitality",
      icon: "star",
      roles: [
        "Front Office Associate",
        "Guest Relations Associate",
        "Food and Beverage Service Associate",
        "Housekeeping Associate",
        "Hotel Operations Assistant",
        "Hospitality Services Coordinator",
      ],
    },
    {
      group: "Freelancing",
      icon: "user",
      roles: [
        "Website Development",
        "SEO Services",
        "Social Media Management",
        "Digital Marketing Consultancy",
        "AI Content Creation",
        "Website Maintenance",
      ],
    },
  ];

/** CAREER OPPORTUNITIES lead-ins, verbatim. */
export const careersCopy = {
  pathways: "Graduates may pursue careers including:",
  freelancing:
    "Many graduates choose to build successful freelance careers by offering:",
} as const;

/** SUCCESS STORIES, verbatim. */
export const successStories = {
  title: "Every Career Begins with Learning",
  lede: "Our graduates leave with practical skills, workplace confidence and industry-relevant experience.",
  pursueLabel: "They pursue careers in:",
  employers: [
    "Technology Companies",
    "Digital Agencies",
    "Start-ups",
    "SMEs",
    "Large Organisations",
    "E-Commerce Businesses",
  ],
  entrepreneurs:
    "Others become entrepreneurs, launching their own digital businesses or freelance consultancies.",
  closing: "Your success story could be next.",
} as const;

/**
 * BLOG. The markdown supplies titles only — no article bodies exist, so these
 * are listed without links rather than pointing at pages that do not exist.
 */
export const blogArticles = [
  "How AI Is Transforming Web Development",
  "Beginner's Guide to Digital Marketing",
  "Top AI Tools Every Student Should Learn",
  "The Future of Digital Careers",
  "Why Every Business Needs Digital Marketing",
  "AI Prompt Engineering for Beginners",
  "Building Your First Professional Website",
  "SEO Trends You Should Know",
] as const;

/**
 * ABOUT US, verbatim from content.md.
 */
export const aboutUs = {
  title: "Empowering the Next Generation of Digital Professionals",
  paragraphs: [
    "AceTek Education believes education should prepare learners for the future—not the past.",
    "We specialise in practical, career-focused training that combines technical knowledge, Artificial Intelligence and workplace experience.",
    "Our programmes are designed to help learners acquire the competencies required in today's rapidly evolving digital economy.",
    "By integrating AI into every stage of learning, we prepare graduates who can adapt quickly, solve real business challenges and contribute meaningfully from day one.",
  ],
  vision:
    "To become a leading provider of AI-powered education that empowers individuals and organisations through practical, future-ready learning.",
  mission: [
    "Deliver high-quality education aligned with industry needs.",
    "Integrate Artificial Intelligence into practical learning.",
    "Develop workplace-ready graduates.",
    "Promote lifelong learning and continuous upskilling.",
    "Support career advancement through practical experience.",
  ],
} as const;

/** STUDENT PROJECTS lead-in and closing line, verbatim. */
export const studentProjectsCopy = {
  lede: "Learning at AceTek Education is project-based. Students develop practical projects that demonstrate real skills.",
  examplesLabel: "Examples include:",
  closing: "Every completed project strengthens your professional portfolio.",
} as const;

export const studentProjects: { title: string; image: string }[] = [
  { title: "Business Websites", image: "/media/project-1.svg" },
  { title: "Portfolio Websites", image: "/media/project-2.svg" },
  { title: "Landing Pages", image: "/media/project-3.svg" },
  { title: "E-Commerce Websites", image: "/media/project-4.svg" },
  { title: "SEO Projects", image: "/media/project-5.svg" },
  { title: "Digital Marketing Campaigns", image: "/media/project-6.svg" },
  { title: "AI Content Strategies", image: "/media/project-7.svg" },
  { title: "Social Media Campaigns", image: "/media/project-8.svg" },
];

/**
 * Student work showcase. Every `skills` entry is taken verbatim from the
 * programme curricula above. The `brief` lines are PLACEHOLDER copy — replace
 * them with real project briefs. Deliberately no outcome metrics: invented
 * figures would read as genuine results claims.
 */
export const studentWork: {
  image: string;
  title: string;
  programme: string;
  brief: string;
  skills: string[];
}[] = [
  {
    image: "/media/work-1.webp",
    title: "Business website",
    programme: "Web Development",
    brief:
      "A mobile-first corporate site for a modern business, built and deployed in class.",
    skills: ["Responsive Web Design", "AI Coding Tools", "Website Deployment"],
  },
  {
    image: "/media/work-2.webp",
    title: "Personal portfolio site",
    programme: "Web Development",
    brief:
      "A personal site students use to present their own completed work to employers.",
    skills: [
      "User Interface Design",
      "User Experience Principles",
      "Portfolio Development",
    ],
  },
  {
    image: "/media/work-3.webp",
    title: "E-commerce storefront",
    programme: "Web Development",
    brief: "A product catalogue and checkout flow assembled on WordPress.",
    skills: ["WordPress Development", "Website Optimisation", "HTML5"],
  },
  {
    image: "/media/work-4.webp",
    title: "Local SEO project",
    programme: "Digital Marketing",
    brief: "Keyword research and on-page work for a small local business.",
    skills: ["SEO", "Google Analytics", "Campaign Optimisation"],
  },
  {
    image: "/media/work-5.svg",
    title: "Social media campaign",
    programme: "Digital Marketing",
    brief:
      "A month-long content calendar produced with AI-assisted copy and imagery.",
    skills: [
      "Social Media Marketing",
      "AI Content Creation",
      "Content Marketing",
    ],
  },
  {
    image: "/media/work-6.svg",
    title: "Email automation flow",
    programme: "Digital Marketing",
    brief: "A welcome sequence with segmentation and scheduled follow-ups.",
    skills: ["Email Marketing", "Marketing Automation", "Marketing Strategy"],
  },
];

/** Campus film. Drop an MP4 at public/media/campus-film.mp4 to enable playback. */
export const film = {
  poster: "/media/film-poster.webp",
  src: "/media/campus-film.mp4",
  title: "Inside AceTek Education",
  caption:
    "A short walkthrough of our classrooms, workshops and traineeship partners.",
} as const;

/** Section imagery. */
export const sectionImages = {
  about: {
    src: "/media/about-campus.webp",
    alt: "AceTek Education campus and classrooms",
  },
  traineeship: {
    src: "/media/traineeship-workplace.webp",
    alt: "Trainee applying skills in a workplace environment",
  },
} as const;

/**
 * The FAQ has no page of its own — each question is tagged with the routes it
 * actually answers, and those pages render the matching subset in place.
 */
export type FaqTopic =
  | "courses"
  | "whyAi"
  | "traineeships"
  | "careers"
  | "enquire";

export type FaqItem = {
  q: string;
  a: string;
  topics: readonly FaqTopic[];
};

export const faqs = [
  {
    q: "Do I need prior experience?",
    a: "No. Many of our programmes are suitable for beginners.",
    topics: ["courses", "enquire"],
  },
  {
    q: "Will I learn to use AI?",
    a: "Yes. AI is integrated into our curriculum to enhance learning and workplace productivity.",
    topics: ["courses", "whyAi", "enquire"],
  },
  {
    q: "Are the programmes practical?",
    a: "Yes. Learning includes workshops, projects and practical assignments.",
    topics: ["courses", "whyAi"],
  },
  {
    q: "Will I build a portfolio?",
    a: "Yes. Students complete projects that showcase their practical skills.",
    topics: ["courses", "careers"],
  },
  {
    q: "Are traineeships available?",
    a: "Selected programmes include traineeship opportunities, subject to placement availability and programme requirements.",
    topics: ["courses", "traineeships", "enquire"],
  },
  {
    q: "What careers can I pursue?",
    a: "Graduates may work in web development, digital marketing, e-commerce, digital business, or freelance consulting.",
    topics: ["traineeships", "careers"],
  },
] as const satisfies readonly FaqItem[];

/** Questions relevant to one page, in the order they are authored above. */
export function faqsFor(topic: FaqTopic): readonly FaqItem[] {
  return faqs.filter((item) =>
    (item.topics as readonly FaqTopic[]).includes(topic),
  );
}

export const programmeOptions = [
  "AI-Assisted Web Development",
  "AI-Assisted Digital Marketing",
  "Hotel Management (Certificate to Diploma)",
  "Traineeship opportunities",
  "Corporate / partnership enquiry",
] as const;

export const contact = {
  website: "www.acetekedu.com",
  websiteHref: "http://www.acetekedu.com",
  email: "info@acetekedu.com",
  /* Placeholder retained from the content document. */
  phone: "+65 XXXX XXXX",
} as const;
