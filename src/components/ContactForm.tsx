"use client";

import { FormEvent, useEffect, useState } from "react";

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
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [serverError, setServerError] = useState("");
  const [deliveryConfigured, setDeliveryConfigured] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/inquiry")
      .then((r) => r.json())
      .then((data: { configured?: boolean }) => {
        if (!cancelled) setDeliveryConfigured(Boolean(data.configured));
      })
      .catch(() => {
        if (!cancelled) setDeliveryConfigured(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSubmit(e: FormEvent) {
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

    setStatus("sending");
    setServerError("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          fields: {
            name: fields.name.trim(),
            email: fields.email.trim(),
            topic: fields.topic,
            message: fields.message.trim(),
          },
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("failed");
        setServerError(
          data.error ||
            "Your message could not be delivered. Please try again later."
        );
        return;
      }
      setStatus("sent");
      setFields({ name: "", email: "", topic: "general", message: "" });
    } catch {
      setStatus("failed");
      setServerError("Network error — your message was not sent.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      {deliveryConfigured === false && (
        <p
          className="rounded-sm border border-antique-rose/40 bg-rose-beige/50 px-4 py-3 text-sm text-deep-espresso/80"
          role="status"
        >
          Online message delivery isn’t connected on this deployment yet. Submissions will not reach
          the studio until email delivery is enabled.
        </p>
      )}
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
            setStatus("idle");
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
            setStatus("idle");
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
            setStatus("idle");
          }}
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "sent" && (
        <p className="text-sm text-deep-espresso/70" role="status">
          Thank you — your message was delivered to the VELORA studio.
        </p>
      )}
      {status === "failed" && serverError && (
        <p className="text-sm text-red-800" role="alert">
          {serverError}
        </p>
      )}
    </form>
  );
}
