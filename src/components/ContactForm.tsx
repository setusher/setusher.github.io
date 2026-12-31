"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { AnimateIcon } from "@animate-ui/react/icons";
import { SentIcon } from "@/components/animate-ui/icons/hugeicons/sent";
import { contact, site } from "@/lib/content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = `${contact.form.subject} ${name}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-field">
        <label htmlFor="contact-name">{contact.form.name}</label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">{contact.form.message}</label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </div>

      <AnimateIcon asChild animateOnHover>
        <button type="submit" className="btn btn-solid contact-submit">
          {contact.form.send}
          <SentIcon size={18} />
        </button>
      </AnimateIcon>

      <p className="contact-hint">{contact.form.hint}</p>
    </form>
  );
}
