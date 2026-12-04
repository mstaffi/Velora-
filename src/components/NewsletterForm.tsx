"use client";

import { FormEvent, useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "ok">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setStatus("ok");
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-2" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setStatus("idle");
          }}
          placeholder="Your email"
          className="w-full rounded-sm border border-warm-ivory/20 bg-warm-ivory/5 px-3 py-2.5 text-sm text-warm-ivory placeholder:text-warm-ivory/40 focus:border-champagne-gold focus:outline-none focus:ring-1 focus:ring-champagne-gold"
          autoComplete="email"
        />
        <button
          type="submit"
          className="shrink-0 rounded-sm bg-champagne-gold px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-deep-espresso transition hover:bg-[#d4b38c]"
        >
          Join
        </button>
      </div>
      {error && <p className="text-xs text-[#f0c4c4]">{error}</p>}
      {status === "ok" && (
        <p className="text-xs text-champagne-gold">
          Thank you — we&apos;ve noted your interest. Newsletter delivery requires a mailing
          provider before launch.
        </p>
      )}
    </form>
  );
}
