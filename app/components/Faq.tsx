'use client';

import { useState } from 'react';
import type { CSSProperties } from 'react';
import type { FaqItem } from '../data/content';
import { Icon } from './Icons';

type FaqProps = {
  /** The questions this page answers — see `faqsFor()` in data/content. */
  items: readonly FaqItem[];
  title?: string;
  /** Muted sits the section on the neutral band, for pages that end on white. */
  tone?: 'default' | 'muted';
};

export function Faq({
  items,
  title = 'Frequently asked questions',
  tone = 'default',
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(null);

  if (items.length === 0) return null;

  return (
    <section
      id="faq"
      style={{
        borderTop: 'var(--border-hairline)',
        background: tone === 'muted' ? 'var(--color-neutral-50)' : undefined,
      }}
    >
      <div className="sectionHead sectionHead--center">
        <div className="eyebrow" data-reveal>
          <span className="dot" />
          FAQ
        </div>
        <h2 data-reveal style={{ '--rd': '80ms' } as CSSProperties}>
          {title}
        </h2>
      </div>

      <div className="faq">
        {items.map((item, i) => {
          const isOpen = open === i;
          const panelId = `faq-panel-${i}`;
          const buttonId = `faq-button-${i}`;

          return (
            <div
              className="faq__item"
              key={item.q}
              data-reveal
              style={{ '--rd': `${i * 60}ms` } as CSSProperties}
            >
              <h3>
                <button
                  className="faq__q"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {item.q}
                  <span className="faq__ic">
                    <Icon name="plus" size={14} strokeWidth={2.4} />
                  </span>
                </button>
              </h3>
              <div
                className="faq__a"
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
              >
                <p>{item.a}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
