"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { heroSlides, routes } from "../data/content";

/**
 * Full-bleed sliding hero.
 *
 * Client component because the slider owns an index — the previous static hero
 * was a server component.
 *
 * The three programme thumbnails were previously decorative; they now act as
 * the slide selectors for slides 2–4, alongside a dot control covering all four
 * for keyboard and screen-reader users.
 *
 * Each slide's photo is optional: globals.css layers the scrim gradients over
 * `--slide-img`, so a missing file leaves the gradient carrying the slide.
 */

const AUTOPLAY_MS = 7000;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const go = useCallback((next: number) => {
    setIndex(
      ((next % heroSlides.length) + heroSlides.length) % heroSlides.length,
    );
  }, []);

  useEffect(() => {
    /* Auto-advance is motion; users who opt out get a manual slider. */
    if (
      paused ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      AUTOPLAY_MS,
    );
    return () => clearInterval(timer.current);
  }, [paused]);

  return (
    <section
      className="hero"
      id="home"
      aria-roledescription="carousel"
      aria-label="AceTek Education highlights"
      /* Pausing on hover and on keyboard focus keeps the slide from changing
         out from under someone reading or tabbing through it. */
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="hero__track"
        style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
      >
        {heroSlides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              className="heroSlide"
              key={slide.ctaHref}
              style={
                { "--slide-img": `url('${slide.image}')` } as CSSProperties
              }
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${heroSlides.length}`}
              aria-hidden={!active}
            >
              <div className="hero__inner">
                <div className="hero__copy">
                  <div className="eyebrow eyebrow--glass">
                    <span className="dot" />
                    {slide.eyebrow}
                  </div>

                  <h1>
                    {slide.titleBefore}
                    <span className="accent">{slide.accent}</span>
                    {slide.titleAfter}
                  </h1>

                  <p className="lede">{slide.lede}</p>

                  <div className="hero__cta">
                    {/* Off-screen slides are aria-hidden, so their links must
                        leave the tab order too, or focus lands on nothing. */}
                    <Link
                      className="btn btn--primary"
                      href={slide.ctaHref}
                      tabIndex={active ? undefined : -1}
                    >
                      {slide.ctaLabel}
                    </Link>
                    <Link
                      className="btn btn--ghostDark"
                      href={routes.enquire}
                      tabIndex={active ? undefined : -1}
                    >
                      Enquire Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/*
       * One control, not two. Previously there were dots for every slide plus
       * thumbnails for only some, so the two disagreed about how many slides
       * existed. Every slide has a tab and these ARE the indicator — below
       * 1080px CSS drops the labels and leaves the rules, so the same buttons
       * serve both layouts and the counts can never drift apart again.
       *
       * The active tab's rule fills over the autoplay interval, which is handed
       * to CSS as a variable so the animation cannot drift from the timer.
       */}
      <div
        className={`hTabs${paused ? " is-paused" : ""}`}
        role="tablist"
        aria-label={`Choose a slide, ${heroSlides.length} available`}
        style={{ "--autoplay": `${AUTOPLAY_MS}ms` } as CSSProperties}
      >
        {heroSlides.map((slide, i) => (
          <button
            type="button"
            role="tab"
            className={`hTab${i === index ? " hTab--active" : ""}`}
            key={slide.ctaHref}
            onClick={() => go(i)}
            aria-selected={i === index}
            aria-label={`Slide ${i + 1} of ${heroSlides.length}: ${slide.thumb.title}`}
          >
            <span className="hTab__rule">
              {/* Remounted whenever the active slide changes, which is what
                  restarts the fill — a CSS animation will not replay on an
                  element that merely had a class toggled back on. */}
              <i key={`${i}-${index}`} />
            </span>
            <span className="hTab__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="hTab__title">{slide.thumb.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
