"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, TouchEvent } from "react";
import { heroSlides, routes } from "../data/content";
import { Icon } from "./Icons";

/**
 * Full-bleed sliding hero with responsive video playback and continuous slider controls.
 *
 * Features:
 * 1. Continuous uninterrupted autoplay (no hover stop).
 * 2. Previous / Next arrow navigation buttons.
 * 3. Direct tab jump navigation with active progress indicator.
 * 4. Keyboard navigation (ArrowLeft, ArrowRight).
 * 5. Touch swipe gestures for mobile/tablet.
 * 6. Active video synchronization with automatic reset and playback management.
 */

const AUTOPLAY_MS = 7000;

export function Hero() {
  const [index, setIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const go = useCallback((next: number) => {
    setIndex(
      ((next % heroSlides.length) + heroSlides.length) % heroSlides.length,
    );
  }, []);

  const nextSlide = useCallback(() => {
    go(index + 1);
  }, [go, index]);

  const prevSlide = useCallback(() => {
    go(index - 1);
  }, [go, index]);

  /* Sync video playback with active slide index */
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [index]);

  /* Uninterrupted autoplay timer */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroSlides.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, []);

  /* Keyboard controls */
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  /* Touch swipe controls */
  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    touchStartX.current = null;
    if (Math.abs(diffX) > 40) {
      if (diffX > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section
      className="hero"
      id="home"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="AceTek Education highlights"
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slide track */}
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
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${heroSlides.length}`}
              aria-hidden={!active}
            >
              {slide.video && (
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  className="heroSlide__video"
                  src={slide.video}
                  muted
                  loop
                  playsInline
                  aria-hidden="true"
                />
              )}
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

      {/* Prev / Next Arrow Controllers */}
      <button
        type="button"
        className="heroNavBtn heroNavBtn--prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <Icon name="arrowLeft" size={20} strokeWidth={2.5} />
      </button>

      <button
        type="button"
        className="heroNavBtn heroNavBtn--next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <Icon name="arrowRight" size={20} strokeWidth={2.5} />
      </button>

      {/* Bottom Control Bar with Slide Tabs */}
      <div
        className="hTabs"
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
