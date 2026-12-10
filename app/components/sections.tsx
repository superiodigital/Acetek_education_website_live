import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  aiBenefits,
  careerPaths,
  careersCopy,
  contact,
  film,
  studentWork,
  industries,
  journey,
  programmes,
  routes,
  sectionImages,
  studentProjects,
  studentProjectsCopy,
  successStories,
  traineeshipBenefits,
  traineeshipGains,
  values,
  whyChoose,
} from "../data/content";
import { Icon } from "./Icons";
import { Media, VideoBlock } from "./Media";
import { PromptComposer } from "./PromptComposer";

/** Staggered reveal delay, expressed through the --rd custom property. */
const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/* ---------------------------------------------------------------
   Banner for inner routes. The photographic hero is home-only.
   --------------------------------------------------------------- */
export function PageHero({
  eyebrow,
  title,
  lede,
  variant = "dark",
  visual,
}: {
  /** Omitted on routes whose first section already shows the same label. */
  eyebrow?: string;
  title: string;
  lede: string;
  /** Use "light" when the section directly below is itself dark. */
  variant?: "dark" | "light";
  /** Optional decorative artwork for the banner's empty side. */
  visual?: ReactNode;
}) {
  const isLight = variant === "light";

  return (
    <section
      className={`pageHero${isLight ? " pageHero--light" : ""}${
        visual ? " pageHero--split" : ""
      }`}
    >
      <div className="pageHero__copy">
        {eyebrow && (
          <div
            className={`eyebrow${isLight ? "" : " eyebrow--dark"}`}
            data-reveal
          >
            <span className="dot" />
            {eyebrow}
          </div>
        )}
        <h1 data-reveal style={delay(80)}>
          {title}
        </h1>
        <p className="lede" data-reveal style={delay(140)}>
          {lede}
        </p>
      </div>

      {visual && (
        <div data-reveal="right" style={delay(200)}>
          {visual}
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------
   Journey rail — the one place numbering is used, because
   Learn → Build → Experience → Succeed really is a sequence.
   --------------------------------------------------------------- */
export function JourneyRail() {
  return (
    <div className="rail" aria-label="How the programme works">
      <ol className="rail__grid">
        {journey.map((step, i) => (
          <li
            className="rail__step"
            key={step.n}
            data-reveal
            style={delay(i * 90)}
          >
            <span className="rail__num">{step.n}</span>
            <b>{step.title}</b>
            <p>{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* --------------------------------------------------------------- */
export function About() {
  return (
    <section id="about">
      <div className="split">
        <div>
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            Welcome to AceTek
          </div>
          <h2 data-reveal style={delay(80)}>
            Empowering the next generation of digital professionals
          </h2>

          <div className="stackP" style={{ marginTop: 20 }}>
            <p className="lede" data-reveal style={delay(140)}>
              AceTek Education is a specialist education and training institute
              dedicated to developing future-ready professionals in Artificial
              Intelligence, Web Development and Digital Marketing.
            </p>
            <p className="muted" data-reveal style={delay(200)}>
              Our programmes combine classroom learning with practical projects,
              AI-powered tools and workplace traineeships, ensuring graduates
              are equipped with the knowledge, skills and confidence employers
              seek.
            </p>
            <p className="muted" data-reveal style={delay(260)}>
              Whether you are beginning your career, changing professions or
              upgrading your skills, AceTek Education provides the training you
              need to thrive in the digital economy.
            </p>
          </div>

          <div style={{ marginTop: 32 }} data-reveal>
            <Link className="textlink" href={routes.courses}>
              See our programmes
              <Icon name="arrowRight" size={16} strokeWidth={2.2} />
            </Link>
          </div>
        </div>

        <div data-reveal="right" style={delay(160)}>
          <Media
            src={sectionImages.about.src}
            alt={sectionImages.about.alt}
            ratio="4 / 3"
            className="media--lg"
          />
        </div>
      </div>

      {/* Full width, not stacked in the split's right column — nested there it
          made that column ~535px taller than the text beside it. */}
      <div className="valueGrid valueGrid--row">
        {values.map((value, i) => (
          <div
            className="value"
            key={value.title}
            data-reveal
            style={delay(i * 70)}
          >
            <div className="tile tile--sm">
              <Icon name={value.icon} size={18} />
            </div>
            <b>{value.title}</b>
            <p>{value.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function WhyChoose() {
  return (
    <section
      style={{
        background: "var(--color-neutral-50)",
        borderTop: "var(--border-hairline)",
      }}
    >
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Why AceTek
        </div>
        <h2 data-reveal style={delay(80)}>
          Six reasons learners choose us
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          Education that prepares you for the future — not the past.
        </p>
      </div>

      <div className="grid3">
        {whyChoose.map((item, i) => (
          <article
            className={`card card--hover${item.featured ? " card--dark" : ""}`}
            key={item.title}
            data-reveal
            style={delay((i % 3) * 80)}
          >
            {item.featured ? (
              <div
                className="eyebrow eyebrow--dark"
                style={{ marginBottom: 20 }}
              >
                <span className="dot" />
                Featured
              </div>
            ) : (
              <div className="tile">
                <Icon name={item.icon} />
              </div>
            )}

            <h3>{item.title}</h3>
            <p>{item.desc}</p>

            {item.featured && (
              <div style={{ marginTop: 22 }}>
                <Link
                  className="textlink textlink--gold"
                  href={routes.traineeships}
                >
                  How traineeships work
                  <Icon name="arrowRight" size={16} strokeWidth={2.2} />
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Programmes() {
  return (
    <section id="programmes" style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Our Programmes
        </div>
        <h2 data-reveal style={delay(80)}>
          Focused pathways into the{" "}
          <span className="mark">digital economy</span> and global hospitality
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          Every programme pairs structured learning with practical, real-world
          experience — from AI-powered digital skills to hands-on hotel
          training.
        </p>
      </div>

      <div className="progGrid">
        {programmes.map((programme, i) => (
          <article
            className="prog"
            key={programme.title}
            data-reveal
            style={delay(i * 100)}
          >
            <Media
              src={programme.image}
              alt={`${programme.title} programme`}
              ratio="16 / 9"
              className="prog__media"
              position={programme.imagePosition}
            />
            <div className="prog__top">
              <div
                className={`tile prog__tile${programme.variant === "mkt" ? " tile--blue" : ""}`}
              >
                <Icon name={programme.icon} size={24} />
              </div>
              <div>
                <div className="prog__kicker">{programme.kicker}</div>
                <h3>{programme.title}</h3>
              </div>
            </div>

            {/* HOME uses the shorter "Our Programmes" line; the COURSES page
                renders `desc`, which is the source's own heading line. */}
            <p className="prog__desc">{programme.blurb}</p>

            <div className="prog__sub">What You Will Learn</div>
            <div className="chips chips--light">
              {programme.learn.map((topic) => (
                <span className="chip" key={topic}>
                  {topic}
                </span>
              ))}
            </div>

            <p className="prog__for">
              <b>Suitable for:</b> {programme.suitableFor.join(" · ")}
            </p>

            <div className="prog__foot">
              <Link
                className="btn btn--primary"
                href={`${routes.courses}/${programme.slug}`}
              >
                Learn More
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function WhyAI({
  showIndustries = true,
  showLede = true,
}: { showIndustries?: boolean; showLede?: boolean } = {}) {
  /* The track is duplicated so the marquee can loop seamlessly at -50%. */
  const loop = [...industries, ...industries];

  return (
    <section className="band" id="why-ai">
      <div className="sectionHead">
        <div className="eyebrow eyebrow--dark" data-reveal>
          <span className="dot" />
          Why Learn AI
        </div>
        <h2 data-reveal style={delay(80)}>
          Learning AI today means preparing for{" "}
          <span className="accent">tomorrow&apos;s</span> workplace
        </h2>
        {/* Suppressed on /why-ai: the page banner above already carries both
            of these sentences from the markdown. */}
        {showLede && (
          <p className="lede" data-reveal style={delay(140)}>
            Artificial Intelligence is changing how businesses operate. Employers
            increasingly seek professionals who understand how to use AI
            responsibly and effectively.
          </p>
        )}
      </div>

      <div className="bandSplit">
        <div className="benefitGrid">
          {aiBenefits.map((benefit, i) => (
            <div
              className="benefit"
              key={benefit.title}
              data-reveal
              style={delay(i * 90)}
            >
              <div className="tile tile--gold">
                <Icon name={benefit.icon} size={20} />
              </div>
              <b>{benefit.title}</b>
              <p>{benefit.desc}</p>
            </div>
          ))}
        </div>

        <div data-reveal="right" style={delay(200)}>
          <PromptComposer />
        </div>
      </div>

      {showIndustries && (
        <div className="marquee" data-reveal>
          <div className="marquee__label">AI is now widely used in</div>
          {/* Visual loop is decorative; the list below carries the real content. */}
          <div className="marquee__track" aria-hidden="true">
            {loop.map((industry, i) => (
              <span className="chip" key={`${industry}-${i}`}>
                {industry}
              </span>
            ))}
          </div>
          <ul
            style={{
              position: "absolute",
              width: 1,
              height: 1,
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
            }}
          >
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Traineeships() {
  return (
    <section id="traineeships" style={{ borderTop: "var(--border-hairline)" }}>
      <div className="split">
        <div>
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            Traineeships
          </div>
          <h2 data-reveal style={delay(80)}>
            Learn through real workplace experience
          </h2>
          <p className="lede" data-reveal style={delay(140)}>
            Our traineeship programmes bridge the gap between education and
            employment by allowing learners to apply their skills in a workplace
            environment.
          </p>
          <p
            className="muted"
            data-reveal
            style={{ ...delay(200), marginTop: 16 }}
          >
            Participants gain practical exposure while developing professional
            competencies valued by employers.
          </p>

          <div className="prog__sub" style={{ marginTop: 28 }} data-reveal>
            Benefits
          </div>
          <ul className="checklist" data-reveal style={delay(60)}>
            {traineeshipBenefits.map((benefit) => (
              <li key={benefit}>
                <Icon name="check" size={15} strokeWidth={3} />
                {benefit}
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 30 }} data-reveal>
            <Link className="btn btn--primary" href={routes.enquire}>
              Ask about traineeships
            </Link>
          </div>
        </div>

        <div data-reveal="right" style={delay(160)}>
          <Media
            src={sectionImages.traineeship.src}
            alt={sectionImages.traineeship.alt}
            ratio="16 / 9"
            className="media--lg"
            style={{ marginBottom: 20 }}
          />
          <div className="card">
            <div className="prog__sub" style={{ marginBottom: 0 }}>
              What you&apos;ll gain
            </div>
            <ul className="checklist">
              {traineeshipGains.map((gain) => (
                <li key={gain}>
                  <Icon name="check" size={15} strokeWidth={3} />
                  {gain}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Careers() {
  return (
    <section
      id="careers"
      style={{
        background: "var(--color-neutral-50)",
        borderTop: "var(--border-hairline)",
      }}
    >
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Career Opportunities
        </div>
        <h2 data-reveal style={delay(80)}>
          Career Pathways
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          {careersCopy.pathways}
        </p>
      </div>

      <div className="paths">
        {careerPaths.map((path, i) => (
          <div
            className="path"
            key={path.group}
            data-reveal
            style={delay(i * 80)}
          >
            <div className="path__h">
              <span
                style={{ color: "var(--color-primary-500)", display: "flex" }}
              >
                <Icon name={path.icon} size={17} />
              </span>
              <b>{path.group}</b>
            </div>
            {/* Freelancing is its own section in the source, with a lead-in the
                other three groups do not have. */}
            {path.group === "Freelancing" && (
              <p className="muted" style={{ marginBottom: 10 }}>
                {careersCopy.freelancing}
              </p>
            )}
            <ul>
              {path.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   SUCCESS STORIES. No testimonials are shown because the source
   document supplies none — inventing quotes would be fabricated proof.
   --------------------------------------------------------------- */
export function SuccessStories() {
  return (
    <section id="success" style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Success Stories
        </div>
        <h2 data-reveal style={delay(80)}>
          {successStories.title}
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          {successStories.lede}
        </p>
      </div>

      <div className="split">
        <div data-reveal>
          <div className="prog__sub">{successStories.pursueLabel}</div>
          <ul className="checklist">
            {successStories.employers.map((employer) => (
              <li key={employer}>
                <Icon name="check" size={15} strokeWidth={3} />
                {employer}
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal="right" style={delay(120)}>
          <p className="lede">{successStories.entrepreneurs}</p>
          <p className="lede" style={{ marginTop: 16, fontWeight: 600 }}>
            {successStories.closing}
          </p>
          <div style={{ marginTop: 26 }}>
            <Link className="btn btn--primary" href={routes.enquire}>
              Enquire Today
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Projects() {
  return (
    <section id="projects" style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Student Projects
        </div>
        <h2 data-reveal style={delay(80)}>
          Build a Portfolio Employers Value
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          {studentProjectsCopy.lede}
        </p>
        <p className="muted" data-reveal style={{ ...delay(180), marginTop: 12 }}>
          {studentProjectsCopy.examplesLabel}
        </p>
      </div>

      <div className="projGrid">
        {studentProjects.map((project, i) => (
          <div
            className="proj"
            key={project.title}
            data-reveal
            style={delay(i * 60)}
          >
            <Media
              src={project.image}
              alt={project.title}
              ratio="4 / 3"
              sizes="(max-width: 860px) 50vw, 25vw"
              className="proj__media"
            />
            <span className="proj__n">/{String(i + 1).padStart(2, "0")}</span>
            <b>{project.title}</b>
          </div>
        ))}
      </div>

      <p
        className="lede"
        data-reveal
        style={{ marginTop: 30, textAlign: "center" }}
      >
        {studentProjectsCopy.closing}
      </p>
    </section>
  );
}

/* ---------------------------------------------------------------
   Campus film + student-life gallery.
   --------------------------------------------------------------- */
export function CampusFilm() {
  return (
    <section className="filmBand">
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Inside AceTek
        </div>
        <h2 data-reveal style={delay(80)}>
          See how we <span className="accent">teach</span>
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          Classrooms, practical workshops and the workplace partners our
          learners train with.
        </p>
      </div>
      <div data-reveal="scale" style={delay(160)}>
        <VideoBlock
          poster={film.poster}
          src={film.src}
          title={film.title}
          caption={film.caption}
        />
      </div>
    </section>
  );
}

export function StudentWork() {
  return (
    <section style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Student Work
        </div>
        <h2 data-reveal style={delay(80)}>
          What our learners actually build
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          Every project is produced in class and goes straight into the
          portfolio students show employers.
        </p>
      </div>

      <div className="workGrid">
        {studentWork.map((item, i) => (
          <article
            className="work"
            key={item.title}
            data-reveal
            style={delay((i % 3) * 80)}
          >
            <Media
              src={item.image}
              alt={item.title}
              ratio="4 / 3"
              sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
              className="work__media"
            />
            <div className="work__body">
              <span className="work__tag">{item.programme}</span>
              <h3>{item.title}</h3>
              <p>{item.brief}</p>
              <div className="chips chips--light work__skills">
                {item.skills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function FinalCta() {
  return (
    <section className="cta">
      <div className="eyebrow eyebrow--dark" data-reveal>
        <span className="dot" />
        Begin Your Journey Today
      </div>
      <h2 data-reveal style={delay(80)}>
        Learn AI. Gain practical skills. Build your career.
      </h2>
      <p data-reveal style={delay(140)}>
        Discover how AI can enhance your career and unlock new opportunities.
      </p>
      <div className="cta__row" data-reveal style={delay(200)}>
        <Link className="btn btn--gold" href={routes.enquire}>
          Enquire Today
        </Link>
        <Link className="btn btn--ghostDark" href={routes.courses}>
          Explore Courses
        </Link>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div>
          {/* Reversed lockup: outlined wordmark and gold badge, drawn for dark navy. */}
          <Image
            className="footer__logo"
            src="/brand/logo-alt.png"
            alt="AceTek Education"
            width={608}
            height={56}
          />
          <p>
            Empowering future-ready digital professionals through practical,
            AI-integrated training.
          </p>
        </div>

        <div>
          <h4>Programmes</h4>
          <ul>
            <li>
              <Link href={routes.courses}>AI-Assisted Web Development</Link>
            </li>
            <li>
              <Link href={routes.courses}>AI-Assisted Digital Marketing</Link>
            </li>
            <li>
              <Link href={`${routes.courses}/hotel-management`}>
                Hotel Management
              </Link>
            </li>
            <li>
              <Link href={routes.traineeships}>Traineeships</Link>
            </li>
            <li>
              <Link href={routes.careers}>Student Projects</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Institute</h4>
          <ul>
            <li>
              <Link href={routes.about}>About Us</Link>
            </li>
            <li>
              <Link href={routes.whyAi}>Why Learn AI</Link>
            </li>
            <li>
              <Link href={routes.careers}>Career Opportunities</Link>
            </li>
            {/* FAQ is no longer a destination — the questions live on the
                pages that answer them, so this points at the fullest set. */}
            <li>
              <Link href={`${routes.courses}#faq`}>FAQ</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={contact.websiteHref}>{contact.website}</a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <Link href={routes.enquire}>Send an enquiry</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          &copy; {new Date().getFullYear()} AceTek Education. All rights
          reserved.
        </span>
        <em>Learn &bull; Build &bull; Experience &bull; Succeed</em>
      </div>
    </footer>
  );
}
