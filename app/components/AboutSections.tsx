import Link from "next/link";
import type { CSSProperties } from "react";
import {
  aboutIntro,
  aceValues,
  certifications,
  facilities,
  overseas,
  storyHeading,
  timeline,
  visionMission,
  welcome,
} from "../data/about";
import { aboutUs, values } from "../data/content";
import { Icon } from "./Icons";
import { Media } from "./Media";
import { TeamTabs } from "./TeamTabs";

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/* ---------------------------------------------------------------
   ABOUT US, from the content markdown.
   This sits above the client-supplied AceTek College Singapore copy that
   follows, which describes a different institution — so the vision and mission
   further down the page are deliberately NOT the same as these.
   --------------------------------------------------------------- */
export function AboutUs() {
  return (
    <section id="about-us" style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          About Us
        </div>
        <h2 data-reveal style={delay(80)}>
          {aboutUs.title}
        </h2>
      </div>

      {aboutUs.paragraphs.map((para, i) => (
        <p
          className="lede"
          key={para}
          data-reveal
          style={{ ...delay(120 + i * 60), marginTop: i === 0 ? 0 : 14 }}
        >
          {para}
        </p>
      ))}

      <div className="split" style={{ marginTop: 44 }}>
        <div data-reveal>
          <div className="prog__sub">Our Vision</div>
          <p className="lede">{aboutUs.vision}</p>
        </div>
        <div data-reveal="right" style={delay(120)}>
          <div className="prog__sub">Our Mission</div>
          <ul className="checklist">
            {aboutUs.mission.map((item) => (
              <li key={item}>
                <Icon name="check" size={15} strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="prog__sub" style={{ marginTop: 44 }} data-reveal>
        Our Values
      </div>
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
export function AboutIntro() {
  return (
    <section className="aboutIntro">
      <div className="eyebrow" data-reveal>
        <span className="dot" />
        {aboutIntro.eyebrow}
      </div>
      <h1 data-reveal style={delay(80)}>
        {aboutIntro.titleLead}{" "}
        <span className="accent accent--ink">{aboutIntro.titleAccent}</span>
        {aboutIntro.titleTail}
      </h1>
      <p className="lede" data-reveal style={delay(140)}>
        {aboutIntro.lede}
      </p>
      <div data-reveal="scale" style={delay(200)}>
        <Media
          src={aboutIntro.image}
          alt="Illustration of an AceTek College campus built from giant letters spelling the college name"
          ratio="40 / 21"
          sizes="100vw"
          priority
          className="media--lg"
        />
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Story() {
  return (
    <section>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          {storyHeading.eyebrow}
        </div>
        <h2 data-reveal style={delay(80)}>
          {storyHeading.title}
        </h2>
      </div>

      <ol className="timeline">
        {timeline.map((event, i) => (
          <li
            className={`tl${event.emphasis ? ` tl--${event.emphasis}` : ""}`}
            key={event.year}
            data-reveal="left"
            style={delay(i * 80)}
          >
            <span className="tl__dot" aria-hidden="true" />
            <span className="tl__year">{event.year}</span>
            <div className="tl__body">
              <b>{event.title}</b>
              <p>{event.copy}</p>
            </div>
            <Media
              src={event.image}
              alt={`${event.year} — ${event.title}`}
              ratio="2 / 1"
              sizes="(max-width: 1080px) 100vw, 300px"
              className="tl__media"
            />
          </li>
        ))}
      </ol>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function VisionMission() {
  return (
    <section>
      <div className="vmGrid">
        <div className="vm vm--vision" data-reveal>
          <span className="vm__label">Vision</span>
          <p className="vm__lead">{visionMission.vision}</p>
        </div>
        <div className="vm vm--mission" data-reveal style={delay(140)}>
          <span className="vm__label">Mission</span>
          <p className="vm__body">{visionMission.mission}</p>
        </div>
      </div>

      <div className="aceGrid">
        {aceValues.map((value, i) => (
          <div
            className="ace"
            key={value.letter}
            data-reveal="scale"
            style={delay(i * 140)}
          >
            <span className="ace__letter" aria-hidden="true">
              {value.letter}
            </span>
            <b>{value.title}</b>
            <p>{value.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function WelcomeMessage() {
  return (
    <section>
      <div className="welcome" data-reveal="scale">
        <Media
          src={welcome.image}
          alt={`${welcome.name}, ${welcome.role}`}
          ratio="4 / 5"
          sizes="(max-width: 860px) 100vw, 240px"
          className="welcome__media"
        />
        <div>
          <div className="eyebrow">
            <span className="dot" />
            {welcome.eyebrow}
          </div>
          <blockquote className="welcome__quote">“{welcome.quote}”</blockquote>
          {welcome.paragraphs.map((paragraph) => (
            <p className="welcome__p" key={paragraph.slice(0, 32)}>
              {paragraph}
            </p>
          ))}
          <div className="welcome__name">{welcome.name}</div>
          <div className="welcome__role">{welcome.role}</div>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Facilities() {
  return (
    <section id="facilities">
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          {facilities.eyebrow}
        </div>
        <h2 data-reveal style={delay(80)}>
          {facilities.title}
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          {facilities.lede}
        </p>
      </div>

      <div className="facilityGrid">
        {facilities.images.map((image, i) => (
          <div
            key={image.src}
            className={i === 0 ? "facility facility--lead" : "facility"}
            data-reveal="scale"
            style={delay(i * 70)}
          >
            <Media
              src={image.src}
              alt={image.alt}
              ratio={i === 0 ? "1 / 1" : "4 / 3"}
              sizes="(max-width: 860px) 50vw, 25vw"
              className="media--lg"
            />
          </div>
        ))}
      </div>

      <div className="campusNote" data-reveal>
        <b>{facilities.campusName}</b>
        <p>{facilities.campusDetail}</p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Team() {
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
          Our team
        </div>
        <h2 data-reveal style={delay(80)}>
          The people behind AceTek.
        </h2>
      </div>
      <TeamTabs />
    </section>
  );
}

/* --------------------------------------------------------------- */
export function Certifications() {
  return (
    <section id="certifications">
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          Certifications
        </div>
        <h2 data-reveal style={delay(80)}>
          Accreditations you can verify.
        </h2>
      </div>

      <div className="certGrid">
        {certifications.map((cert, i) => (
          <div
            className="cert"
            key={cert.tag}
            data-reveal
            style={delay(i * 100)}
          >
            <span className="cert__tag">{cert.tag}</span>
            <div>
              <b>{cert.title}</b>
              <p>{cert.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- */
export function OverseasCentre() {
  return (
    <section>
      <div className="overseas" data-reveal="scale">
        <div>
          <div className="eyebrow">
            <span className="dot" />
            {overseas.eyebrow}
          </div>
          <h2 className="overseas__title">{overseas.title}</h2>
          <p className="overseas__copy">{overseas.copy}</p>
          <Link className="btn btn--primary" href={overseas.ctaHref}>
            {overseas.ctaLabel}
            <Icon name="arrowRight" size={16} strokeWidth={2.2} />
          </Link>
        </div>
        <Media
          src={overseas.image}
          alt="AceTek College, Singapore"
          ratio="17 / 12"
          sizes="(max-width: 860px) 100vw, 340px"
          className="media--lg"
        />
      </div>
    </section>
  );
}
