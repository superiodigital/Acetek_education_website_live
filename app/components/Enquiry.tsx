'use client';

import { useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { contact, programmeOptions } from '../data/content';
import { Icon } from './Icons';

export function Enquiry() {
  const [submitted, setSubmitted] = useState(false);

  /**
   * No backend is wired up yet, so the form deliberately does not transmit
   * anything — it acknowledges locally and clears. Point this at a route
   * handler or form service when one exists.
   */
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <section className="enquire" id="enquire">
      <div className="split">
        <div>
          <div className="eyebrow" data-reveal>
            <span className="dot" />
            Contact Us
          </div>
          <h2 data-reveal style={{ '--rd': '80ms' } as CSSProperties}>
            We&apos;d love to hear from you
          </h2>
          <p className="lede" data-reveal style={{ '--rd': '140ms' } as CSSProperties}>
            Whether you&apos;re interested in our programmes, traineeships or partnerships, our team
            is ready to assist.
          </p>

          <div className="contactCard" data-reveal style={{ '--rd': '200ms' } as CSSProperties}>
            <h3>AceTek Education</h3>
            <p>Empowering future-ready digital professionals.</p>
            <div className="contactList">
              <a href={contact.websiteHref}>
                <Icon name="globe" size={17} />
                {contact.website}
              </a>
              <a href={`mailto:${contact.email}`}>
                <Icon name="mail" size={17} />
                {contact.email}
              </a>
              <span>
                <Icon name="phone" size={17} />
                {contact.phone}
              </span>
            </div>
          </div>
        </div>

        <form
          className="form"
          onSubmit={onSubmit}
          data-reveal="right"
          style={{ '--rd': '160ms' } as CSSProperties}
        >
          <div className="field">
            <label htmlFor="f-name">Name</label>
            <input
              id="f-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="Your full name"
            />
          </div>
          <div className="field">
            <label htmlFor="f-email">Email</label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
            />
          </div>
          <div className="field">
            <label htmlFor="f-phone">Phone Number</label>
            <input
              id="f-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+65 0000 0000"
            />
          </div>
          <div className="field">
            <label htmlFor="f-programme">Programme of Interest</label>
            <select id="f-programme" name="programme" defaultValue="">
              <option value="">Select a programme</option>
              {programmeOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="field field--full">
            <label htmlFor="f-message">Message</label>
            <textarea
              id="f-message"
              name="message"
              placeholder="Tell us what you'd like to know…"
            />
          </div>

          <div className="field--full">
            <button className="btn btn--primary btn--block" type="submit">
              Submit
            </button>
          </div>

          {submitted && (
            <p className="form__status" role="status">
              Thank you — your enquiry form is not connected to a mailbox yet, so nothing was sent.
            </p>
          )}

          <p className="form__note">
            We&apos;ll respond to your enquiry by email. Your details are used only to answer your
            question.
          </p>
        </form>
      </div>
    </section>
  );
}
