'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { hotelManagementPage } from '../data/content';

/**
 * "Register your interest" form from the Hotel Management PDF.
 * Like the site's main enquiry form, no backend is wired up yet: it does not
 * transmit anything — it acknowledges locally and clears. Point this at a
 * route handler or form service when one exists.
 */
export function HotelRegisterForm() {
  const [submitted, setSubmitted] = useState(false);
  const { fields, submit } = hotelManagementPage.register;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  };

  return (
    <form className="form hotelForm" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="h-name">{fields.name}</label>
        <input id="h-name" name="name" type="text" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="h-mobile">{fields.mobile}</label>
        <input id="h-mobile" name="mobile" type="tel" autoComplete="tel" required />
      </div>
      <div className="field">
        <label htmlFor="h-email">{fields.email}</label>
        <input id="h-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="h-city">{fields.city}</label>
        <input id="h-city" name="city" type="text" autoComplete="address-level2" />
      </div>
      <div className="field field--full">
        <label htmlFor="h-qualification">{fields.qualification}</label>
        <input id="h-qualification" name="qualification" type="text" />
      </div>

      <div className="field--full">
        <button className="btn btn--gold" type="submit">
          {submit}
        </button>
      </div>

      {submitted && (
        <p className="form__status" role="status">
          Thank you — this form is not connected to a mailbox yet, so nothing was sent.
        </p>
      )}
    </form>
  );
}
