import type { CSSProperties } from "react";
import { aboutUs, sectionImages, values } from "../data/content";
import { Icon } from "./Icons";
import { Media } from "./Media";

const delay = (ms: number) => ({ "--rd": `${ms}ms` }) as CSSProperties;

export function AboutUs() {
  return (
    <section id="about-us">
      <div className="split" style={{ alignItems: "center" }}>
        <div>
          <div className="sectionHead" style={{ marginBottom: 24 }}>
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

      <div className="split" style={{ marginTop: 56 }}>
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

      <div className="prog__sub" style={{ marginTop: 56 }} data-reveal>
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
