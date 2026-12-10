import Link from "next/link";
import type { CSSProperties } from "react";
import { learningApproach, programmes, routes } from "../data/content";
import { Icon } from "./Icons";
import { Media } from "./Media";

type Course = (typeof programmes)[number];

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/** How many curriculum topics to preview on a listing card. */
const TOPIC_PREVIEW = 6;

/* ---------------------------------------------------------------
   Listing
   --------------------------------------------------------------- */
export function CourseList() {
  return (
    <section style={{ borderTop: "var(--border-hairline)" }}>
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

      <div className="courseGrid">
        {programmes.map((course, i) => (
          <article
            className="courseCard"
            key={course.slug}
            data-reveal
            style={delay(i * 100)}
          >
            <Media
              src={course.image}
              alt={`${course.title} programme`}
              ratio="16 / 9"
              className="courseCard__media"
              position={course.imagePosition}
            />

            <div className="courseCard__body">
              <div className="prog__kicker">{course.kicker}</div>
              <h3>{course.title}</h3>
              <p className="courseCard__desc">{course.desc}</p>

              {/* Counts are derived from the lists themselves, not asserted. */}
              <div className="courseCard__meta">
                <span>
                  <Icon name="doc" size={15} />
                  {course.learn.length} topics
                </span>
                <span>
                  <Icon name="users" size={15} />
                  {course.suitableFor.length} learner{" "}
                  {course.suitableFor.length === 1 ? "profile" : "profiles"}
                </span>
                <span>
                  <Icon name="briefcase" size={15} />
                  {course.careerRoles.length} career roles
                </span>
              </div>

              <div className="chips chips--light courseCard__chips">
                {course.learn.slice(0, TOPIC_PREVIEW).map((topic) => (
                  <span className="chip" key={topic}>
                    {topic}
                  </span>
                ))}
                {course.learn.length > TOPIC_PREVIEW && (
                  <span className="chip chip--more">
                    +{course.learn.length - TOPIC_PREVIEW} more
                  </span>
                )}
              </div>

              <div className="courseCard__foot">
                <Link
                  className="btn btn--primary"
                  href={`${routes.courses}/${course.slug}`}
                >
                  View programme
                </Link>
                <Link className="btn btn--secondary" href={routes.enquire}>
                  Enquire
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   Learning approach — the markdown lists these six by name only, so no
   descriptions are invented for them.
   --------------------------------------------------------------- */
export function LearningApproach() {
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
          Learning Approach
        </div>
        <h2 data-reveal style={delay(80)}>
          How our programmes are delivered
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          Every programme blends these six modes of learning.
        </p>
      </div>

      <div className="approach">
        {learningApproach.map((mode, i) => (
          <div
            className="approach__item"
            key={mode.title}
            data-reveal
            style={delay(i * 70)}
          >
            <div className="tile tile--sm">
              <Icon name={mode.icon} size={18} />
            </div>
            <b>{mode.title}</b>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------
   Detail page body
   --------------------------------------------------------------- */
export function CourseDetail({ course }: { course: Course }) {
  const others = programmes.filter((p) => p.slug !== course.slug);

  return (
    <>
      <section>
        <div className="split">
          <div>
            <div className="eyebrow" data-reveal>
              <span className="dot" />
              {course.kicker}
            </div>
            <h2 data-reveal style={delay(80)}>
              Programme overview
            </h2>
            <p className="lede" data-reveal style={delay(140)}>
              {course.desc}
            </p>

            <div style={{ marginTop: 28 }} data-reveal>
              <div className="prog__sub">Suitable For</div>
              <ul className="checklist checklist--single">
                {course.suitableFor.map((who) => (
                  <li key={who}>
                    <Icon name="check" size={15} strokeWidth={3} />
                    {who}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="courseCard__foot"
              style={{ marginTop: 32 }}
              data-reveal
            >
              <Link className="btn btn--primary" href={routes.enquire}>
                Enquire about this programme
              </Link>
            </div>
          </div>

          <div data-reveal="right" style={delay(160)}>
            <Media
              src={course.image}
              alt={`${course.title} programme`}
              ratio="4 / 3"
              className="media--lg"
              priority
            />
          </div>
        </div>
      </section>

      <section
        style={{
          background: "var(--color-neutral-50)",
          borderTop: "var(--border-hairline)",
        }}
      >
        <div className="sectionHead">
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            Curriculum
          </div>
          <h2 data-reveal style={delay(80)}>
            What You Will Learn
          </h2>
          <p className="lede" data-reveal style={delay(140)}>
            {course.learn.length} topics covered across the programme.
          </p>
        </div>

        <ol className="curriculum">
          {course.learn.map((topic, i) => (
            <li
              className="curriculum__item"
              key={topic}
              data-reveal
              style={delay((i % 4) * 60)}
            >
              <span className="curriculum__n">
                {String(i + 1).padStart(2, "0")}
              </span>
              <b>{topic}</b>
            </li>
          ))}
        </ol>
      </section>

      <section style={{ borderTop: "var(--border-hairline)" }}>
        <div className="split">
          <div>
            <div className="eyebrow" data-reveal>
              <span className="dot" />
              Career Pathways
            </div>
            <h2 data-reveal style={delay(80)}>
              Where this programme leads
            </h2>
            <p className="lede" data-reveal style={delay(140)}>
              Graduates of this programme may pursue roles including:
            </p>
            <ul className="roleList" data-reveal style={delay(200)}>
              {course.careerRoles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <div style={{ marginTop: 26 }} data-reveal>
              <Link className="textlink" href={routes.careers}>
                See all career pathways
                <Icon name="arrowRight" size={16} strokeWidth={2.2} />
              </Link>
            </div>
          </div>

          <div data-reveal="right" style={delay(160)}>
                <div className="prog__sub">How you&apos;ll learn</div>
                <div className="approach approach--compact">
                  {learningApproach.map((mode) => (
                    <div className="approach__item" key={mode.title}>
                      <div className="tile tile--sm">
                        <Icon name={mode.icon} size={18} />
                      </div>
                      <b>{mode.title}</b>
                    </div>
                  ))}
                </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section
          style={{
            background: "var(--color-neutral-50)",
            borderTop: "var(--border-hairline)",
          }}
        >
          <div className="sectionHead sectionHead--center">
            <h2 data-reveal>Also available</h2>
          </div>
          <div className="otherCourses">
            {others.map((other, i) => (
              <div
                className="otherCourse"
                key={other.slug}
                data-reveal
                style={delay(80 + i * 80)}
              >
                <Media
                  src={other.image}
                  alt={`${other.title} programme`}
                  ratio="16 / 9"
                  className="otherCourse__media"
                  position={other.imagePosition}
                  sizes="(max-width: 860px) 100vw, 40vw"
                />
                <div className="otherCourse__body">
                  <div className="prog__kicker">{other.kicker}</div>
                  <h3>{other.title}</h3>
                  <p>{other.desc}</p>
                  <Link
                    className="btn btn--secondary"
                    href={`${routes.courses}/${other.slug}`}
                  >
                    View programme
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
