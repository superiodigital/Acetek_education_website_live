'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { navLinks, routes } from '../data/content';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock the page behind the full-screen menu, and let Escape close it. */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`nav${scrolled ? ' is-scrolled' : ''}`}>
        <Link className="nav__logo" href={routes.home} aria-label="AceTek Education — home">
          <Image src="/acetek-logo.png" alt="AceTek Education" width={200} height={70} priority />
        </Link>

        <nav className="nav__links" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              className="nav__link"
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link className="btn btn--primary nav__cta" href={routes.enquire}>
            Enquire Now
          </Link>
        </nav>

        <button
          className="nav__burger"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span />
        </button>
      </header>

      {menuOpen && (
        <div className="mobileMenu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="mobileMenu__top">
            <Image src="/acetek-logo.png" alt="AceTek Education" width={170} height={60} />
            <button
              className="mobileMenu__close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              &times;
            </button>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="btn btn--primary"
            href={routes.enquire}
            style={{ marginTop: 26 }}
            onClick={() => setMenuOpen(false)}
          >
            Enquire Now
          </Link>
        </div>
      )}
    </>
  );
}
