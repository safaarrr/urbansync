"use client";

import { useState, type FormEvent } from "react";

const initialForm = {
  name: "",
  email: "",
  service: "Website development",
  message: ""
};

const whatsappNumber = "918075641889";

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const enquiry = [
      "Hi Urban Sync, I'd like to make an enquiry.",
      "",
      "Name: " + form.name.trim(),
      "Email: " + form.email.trim(),
      "Interested in: " + form.service,
      "",
      "Project details:",
      form.message.trim()
    ].join("\n");

    const whatsappUrl = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(enquiry);
    const opened = window.open(whatsappUrl, "_blank");

    if (opened) {
      opened.opener = null;
      setStatus("WhatsApp is ready with your enquiry. Review the message and tap Send to contact Urban Sync.");
      return;
    }

    window.location.href = whatsappUrl;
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
          Enquiry Now <span aria-hidden="true">↗</span>
        </button>
        <p className="form-note">Your enquiry will open in WhatsApp to +91 80756 41889. Review the message and tap Send.</p>
      </div>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  );
}
