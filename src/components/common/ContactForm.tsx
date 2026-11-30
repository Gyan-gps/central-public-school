"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      {submitted ? (
        <p className="form-success" role="status">
          Thank you. Your enquiry has been received.
        </p>
      ) : (
        <>
          <label>
            Name
            <input required name="name" autoComplete="name" />
          </label>
          <label>
            Email address
            <input required type="email" name="email" autoComplete="email" />
          </label>
          <label>
            Phone number
            <input required type="tel" name="phone" autoComplete="tel" />
          </label>
          <label>
            Message
            <textarea required name="message" rows={5} />
          </label>
          <label className="consent">
            <input required type="checkbox" /> I agree to be contacted about my
            enquiry.
          </label>
          <button className="form-submit" type="submit">
            Send Enquiry
          </button>
        </>
      )}
    </form>
  );
}
