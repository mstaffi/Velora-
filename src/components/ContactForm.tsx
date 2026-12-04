"use client";

import { FormEvent, useState } from "react";

type Fields = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export default function ContactForm() {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    topic: "general",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid email.";
    }
    if (!fields.message.trim() || fields.message.trim().length < 15) {
      next.message = "Please share a bit more detail (15+ characters).";
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="contact-name" className="label-field">
          Name
        </label>
        <input
          id="contact-name"
          className="input-field"
          value={fields.name}
          onChange={(e) => {
            setFields((f) => ({ ...f, name: e.target.value }));
            setSent(false);
          }}
          autoComplete="name"
        />
        {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="contact-email" className="label-field">
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          className="input-field"
          value={fields.email}
          onChange={(e) => {
            setFields((f) => ({ ...f, email: e.target.value }));
            setSent(false);
          }}
          autoComplete="email"
        />
        {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="contact-topic" className="label-field">
          Topic
        </label>
        <select
          id="contact-topic"
          className="input-field"
          value={fields.topic}
          onChange={(e) => setFields((f) => ({ ...f, topic: e.target.value }))}
        >
          <option value="general">General</option>
          <option value="custom">Custom order inquiry</option>
          <option value="delivery">Delivery / pickup</option>
          <option value="corporate">Corporate</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-message" className="label-field">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          className="input-field resize-y"
          value={fields.message}
          onChange={(e) => {
            setFields((f) => ({ ...f, message: e.target.value }));
            setSent(false);
          }}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-primary">
        Send message
      </button>
      {sent && (
        <p className="text-sm text-deep-espresso/70" role="status">
          Thanks — your message validated successfully. Delivery to our inbox requires a form
          backend or email service before launch. Meanwhile, write us at{" "}
          <span className="text-antique-rose">hello@velora.example</span>.
        </p>
      )}
    </form>
  );
}
