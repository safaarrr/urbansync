"use client";

import { useState, type FormEvent } from "react";

const initialForm = {
  name: "",
  email: "",
  service: "Website development",
  message: ""
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const enquiry = [
      "URBAN SYNC — PROJECT ENQUIRY",
      "",
      "Name: " + form.name,
      "Email: " + form.email,
      "Interested in: " + form.service,
      "",
      form.message
    ].join("\n");

    try {
      await navigator.clipboard.writeText(enquiry);
      setStatus("Your enquiry has been copied. Paste it into your preferred email or messaging app to send it.");
    } catch {
      setStatus("Clipboard access was unavailable. Please copy the details from the form and send them through your preferred contact channel.");
    }
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input
            required
            autoComplete="name"
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="How should we address you?"
          />
        </label>
        <label>
          <span>Email address</span>
          <input
            required
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="you@example.com"
          />
        </label>
      </div>

      <label>
        <span>What are you looking for?</span>
        <select
          value={form.service}
          onChange={(event) => setForm({ ...form, service: event.target.value })}
        >
          <option>Website development</option>
          <option>Web application development</option>
          <option>Branding &amp; design</option>
          <option>Video production &amp; editing</option>
          <option>Digital marketing</option>
          <option>A combination of services</option>
        </select>
      </label>

      <label>
        <span>Tell us about your idea</span>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          placeholder="A little context is all we need to start."
        />
      </label>

      <div className="form-end">
        <button className="button button-dark" type="submit">
          Copy project enquiry <span aria-hidden="true">↗</span>
        </button>
        <p className="form-note">Your message stays on your device. This form does not send automatically.</p>
      </div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
