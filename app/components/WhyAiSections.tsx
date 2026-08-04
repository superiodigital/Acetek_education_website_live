import Link from "next/link";
import type { CSSProperties } from "react";
import {
  aiFaq,
  aiInProgrammes,
  industriesDetailed,
  routes,
} from "../data/content";
import { Icon } from "./Icons";

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

/* ---------------------------------------------------------------
   Industries as a readable grid.

   The homepage keeps the scrolling marquee, but on this page these ten names
   are the substance of a whole markdown section — a grid lets them actually be
   read. No descriptions: the markdown lists names only.
   --------------------------------------------------------------- */
export function IndustriesGrid() {
  return (
    <section style={{ borderTop: "var(--border-hairline)" }}>
      <div className="sectionHead">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          AI Across Industries
        </div>
        <h2 data-reveal style={delay(80)}>
          Where AI is already at work
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          AI is now widely used across these sectors — which is why the skill
          travels with you, whichever one you join.
        </p>
      </div>

      <ul className="industryGrid">
        {industriesDetailed.map((industry, i) => (
          <li
            className="industry"
            key={industry.name}
            data-reveal
            style={delay((i % 5) * 60)}
          >
            <div className="tile tile--sm">
              <Icon name={industry.icon} size={18} />
            </div>
            <b>{industry.name}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------------
   How AI actually appears in the curriculum.
   --------------------------------------------------------------- */
export function AiInProgrammes() {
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
          AI In Our Curriculum
        </div>
        <h2 data-reveal style={delay(80)}>
          How you&apos;ll actually learn it
        </h2>
        <p className="lede" data-reveal style={delay(140)}>
          {aiFaq.a}
        </p>
      </div>

      <div className="aiProgGrid">
        {aiInProgrammes.map((programme, i) => (
          <article
            className="aiProg"
            key={programme.slug}
            data-reveal
            style={delay(i * 100)}
          >
            <h3>{programme.title}</h3>
            <div className="prog__sub" style={{ marginTop: 14 }}>
              AI topics in this programme
            </div>
            <ul className="aiProg__topics">
              {programme.topics.map((topic) => (
                <li key={topic}>
                  <Icon name="checkCircle" size={16} />
                  {topic}
                </li>
              ))}
            </ul>
            <Link
              className="textlink"
              href={`${routes.courses}/${programme.slug}`}
            >
              See the full curriculum
              <Icon name="arrowRight" size={16} strokeWidth={2.2} />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
