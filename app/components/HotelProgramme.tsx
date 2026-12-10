import type { CSSProperties } from "react";
import { hotelManagementPage as page } from "../data/content";
import { HotelRegisterForm } from "./HotelRegisterForm";
import { Icon } from "./Icons";
import { Media } from "./Media";

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/**
 * Hotel Management detail page. Mirrors Hotel_Management_Website_Content.pdf
 * section for section; all copy comes from `hotelManagementPage`.
 */
export function HotelProgramme() {
  const { hero, glance, journey, experience, nextStep, register } = page;

  return (
    <>
      {/* PDF page 1 — hero */}
      {/* Same banner treatment as the other programme pages (PageHero). */}
      <section className="pageHero">
        <div className="pageHero__copy">
          <div className="eyebrow eyebrow--dark" data-reveal>
            <span className="dot" />
            {hero.eyebrow}
          </div>
          <h1 data-reveal style={delay(80)}>
            {hero.title}
          </h1>
          <p className="lede" data-reveal style={delay(140)}>
            {hero.lede}
          </p>
          <p className="lede hotelHero__qual" data-reveal style={delay(180)}>
            {hero.qualification}
          </p>
          <a
            className="btn btn--gold hotelHero__cta"
            href="#register"
            data-reveal
            style={delay(220)}
          >
            {hero.cta}
          </a>
        </div>
      </section>

      {/* PDF page 1 — at a glance + about. Image sits beside it, as the
          other programme pages place theirs beside the overview. */}
      <section>
        <div className="split split--media">
          <div>
            <h2 data-reveal>{glance.title}</h2>
            <div className="statGrid statGrid--two hotelBlock">
              {glance.highlights.map((h, i) => (
                <div
                  className="statGrid__item"
                  key={h.label}
                  data-reveal
                  style={delay(i * 70)}
                >
                  <b>{h.value}</b>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div data-reveal="right" style={delay(160)}>
            <Media
              src={hero.image}
              alt="Hospitality trainees assisting a guest at a hotel front desk"
              ratio="4 / 3"
              className="media--lg"
              priority
            />
          </div>
        </div>
        <div className="hotelBlock" data-reveal>
          <h3 className="hotelSub">{glance.aboutTitle}</h3>
          <p className="lede">{glance.about}</p>
        </div>
      </section>

      {/* PDF page 2 — learning journey */}
      <section
        style={{
          background: "var(--color-neutral-50)",
          borderTop: "var(--border-hairline)",
        }}
      >
        <div className="sectionHead">
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            {journey.eyebrow}
          </div>
          <h2 data-reveal style={delay(80)}>
            {journey.title}
          </h2>
        </div>
        <ol className="stages">
          {journey.stages.map((stage, i) => (
            <li
              className="stage"
              key={stage.n}
              data-reveal
              style={delay(i * 100)}
            >
              <span className="stage__n">{stage.n}</span>
              <div>
                <h3>{stage.title}</h3>
                <div className="stage__when">{stage.when}</div>
                <p>{stage.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="split split--media hotelBlock">
          <div data-reveal="left">
            <Media
              src={journey.earn.image}
              alt="Hotel lobby"
              ratio="4 / 3"
              className="media--lg"
            />
          </div>
          <div>
            <h3 className="hotelSub hotelSub--lg" data-reveal>
              {journey.earn.title}
            </h3>
            <p className="lede" data-reveal style={delay(80)}>
              {journey.earn.lede}
            </p>
            <ul
              className="checklist hotelList"
              data-reveal
              style={delay(140)}
            >
              {journey.earn.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={15} strokeWidth={3} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PDF page 3 — programme experience */}
      <section style={{ borderTop: "var(--border-hairline)" }}>
        <div className="sectionHead">
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            {experience.eyebrow}
          </div>
          <h2 data-reveal style={delay(80)}>
            {experience.title}
          </h2>
        </div>

        <h3 className="hotelSub" data-reveal>
          {experience.learnTitle}
        </h3>
        <p className="lede" data-reveal style={delay(60)}>
          {experience.learnLede}
        </p>
        <ul className="topicGrid">
          {experience.learn.map((topic, i) => (
            <li key={topic} data-reveal style={delay((i % 2) * 60)}>
              {topic}
            </li>
          ))}
        </ul>

        <h3 className="hotelSub hotelSub--lg hotelBlock" data-reveal>
          {experience.whyTitle}
        </h3>
        <div className="reasonGrid">
          {experience.reasons.map((r, i) => (
            <div
              className="reasonGrid__item"
              key={r.title}
              data-reveal
              style={delay(i * 70)}
            >
              <b>{r.title}</b>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PDF page 4 — next step */}
      <section
        style={{
          background: "var(--color-neutral-50)",
          borderTop: "var(--border-hairline)",
        }}
      >
        <div className="sectionHead">
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            {nextStep.eyebrow}
          </div>
          <h2 data-reveal style={delay(80)}>
            {nextStep.title}
          </h2>
          <p className="lede" data-reveal style={delay(140)}>
            {nextStep.lede}
          </p>
        </div>
        <ul className="destList destList--row">
          {nextStep.destinations.map((place, i) => (
            <li key={place.name} data-reveal style={delay(i * 80)}>
              <Icon name="globe" size={18} />
              <div>
                <b>{place.name}</b>
                <span>{place.desc}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="hotelBlock" data-reveal>
          <h3 className="hotelSub hotelSub--lg">{nextStep.careerTitle}</h3>
          <p className="lede">{nextStep.career}</p>
        </div>
      </section>

      {/* PDF page 4 — call to action + registration */}
      <section className="hotelRegister" id="register">
        <div className="split">
          <div>
            <h2 data-reveal>{register.title}</h2>
            <p className="hotelRegister__tag" data-reveal style={delay(80)}>
              {register.tagline}
            </p>
          </div>
          <div data-reveal="right" style={delay(140)}>
            <h3 className="hotelRegister__formTitle">{register.formTitle}</h3>
            <HotelRegisterForm />
          </div>
        </div>
      </section>
    </>
  );
}
