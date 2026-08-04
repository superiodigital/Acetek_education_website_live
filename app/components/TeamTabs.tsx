"use client";

import { useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { teamGroups, teamTabs, type TeamTabKey } from "../data/about";
import { Media } from "./Media";

/**
 * Tabbed team listing. Uses the ARIA tabs pattern rather than plain buttons so
 * the panel is announced and arrow keys move between tabs.
 */
export function TeamTabs() {
  const [active, setActive] = useState<TeamTabKey>("management");
  const people = teamGroups[active];

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const i = teamTabs.findIndex((t) => t.key === active);
    const next =
      event.key === "ArrowRight"
        ? (i + 1) % teamTabs.length
        : (i - 1 + teamTabs.length) % teamTabs.length;
    setActive(teamTabs[next].key);
  };

  return (
    <>
      <div
        className="tabs"
        role="tablist"
        aria-label="Team groups"
        onKeyDown={onKeyDown}
      >
        {teamTabs.map((tab) => {
          const selected = tab.key === active;
          return (
            <button
              key={tab.key}
              role="tab"
              id={`tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              className={`tabs__btn${selected ? " is-active" : ""}`}
              onClick={() => setActive(tab.key)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        className="teamGrid"
        role="tabpanel"
        id={`panel-${active}`}
        aria-labelledby={`tab-${active}`}
      >
        {people.map((person, i) => (
          /* No data-reveal here: ScrollReveal only scans on mount and route
             change, so cards rendered by a tab switch were never observed and
             stayed at opacity 0. The entrance is a local CSS animation, and
             keying on `active` remounts the cards so it replays each switch. */
          <article
            className="person"
            key={`${active}-${person.name}-${person.role}`}
            style={{ "--rd": `${i * 80}ms` } as CSSProperties}
          >
            <Media
              src={person.image}
              alt={person.name}
              ratio="1 / 1"
              sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 25vw"
              className="person__media"
            />
            <div className="person__body">
              <b>{person.name}</b>
              <span>{person.role}</span>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
