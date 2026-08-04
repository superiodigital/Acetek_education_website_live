'use client';

import { useEffect, useRef, useState } from 'react';
import { hero } from '../data/content';
import { Icon } from './Icons';

/**
 * A student brief being typed into an AI workspace, resolving into the skills
 * the programme actually teaches. Lives in the "Why Learn AI" band rather than
 * the hero, where a real AI workspace is the point the section is making.
 *
 * Starts fully typed so the server-rendered HTML carries real content and the
 * reduced-motion path needs no state change at all.
 */
export function PromptComposer() {
  const [typed, setTyped] = useState<string>(hero.briefs[0]);
  const [chipsIn, setChipsIn] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let brief = 0;
    let chars = hero.briefs[0].length;
    let phase: 'type' | 'erase' = 'erase';

    const step = () => {
      const text = hero.briefs[brief];

      if (phase === 'type') {
        chars += 1;
        setTyped(text.slice(0, chars));
        if (chars >= text.length) {
          phase = 'erase';
          setChipsIn(true);
          timer.current = setTimeout(step, 3400);
          return;
        }
        timer.current = setTimeout(step, 26 + Math.random() * 34);
        return;
      }

      setChipsIn(false);
      chars -= 1;
      setTyped(text.slice(0, chars));
      if (chars <= 0) {
        phase = 'type';
        brief = (brief + 1) % hero.briefs.length;
        timer.current = setTimeout(step, 420);
        return;
      }
      timer.current = setTimeout(step, 10);
    };

    /* Hold the first brief on screen before the cycle begins. */
    timer.current = setTimeout(step, 2600);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <div className="composerWrap">
      <div className="composer">
        <div className="composer__bar">
          <i />
          <i />
          <i />
          <em>AI Workspace</em>
        </div>

        <div className="composer__label">Student brief</div>
        <div className="composer__input">
          <span>{typed}</span>
          <span className="caret" aria-hidden="true" />
        </div>

        <div className="composer__out">
          <div className="composer__label">Skills you&apos;ll apply</div>
          <div className="chips chips--reveal">
            {hero.outputChips.map((chip, i) => (
              <span
                key={chip.label}
                className={`chip${chip.gold ? ' chip--gold' : ''}${chipsIn ? ' is-in' : ''}`}
                style={{ transitionDelay: chipsIn ? `${i * 90}ms` : '0ms' }}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="badgeFloat float">
        <div className="tile tile--sm">
          <Icon name="layers" size={19} />
        </div>
        <div>
          <b>Learn · Build · Experience</b>
          <small>Classroom, projects &amp; workplace</small>
        </div>
      </div>
    </div>
  );
}
