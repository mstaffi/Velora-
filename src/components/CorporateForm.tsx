"use client";

import { FormEvent, useState } from "react";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  giftCount: string;
  budget: string;
  eventDate: string;
  details: string;
};

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  giftCount: "",
  budget: "",
  eventDate: "",
  details: "",
};

export default function CorporateForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setSent(false);
  }

  function validate(): boolean {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Name is required.";
    if (!fields.company.trim()) next.company = "Company is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = "Enter a valid work email.";
    }
    if (!fields.phone.trim() || fields.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid phone number.";
    }
    if (!fields.giftCount || Number(fields.giftCount) < 1) {
      next.giftCount = "Enter number of gifts (at least 1).";
    }
    if (!fields.budget.trim()) next.budget = "Share a budget per gift or total.";
    if (!fields.eventDate) next.eventDate = "Event or delivery date is required.";
    if (!fields.details.trim() || fields.details.trim().length < 20) {
      next.details = "Please share a few more details (20+ characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="surface-panel space-y-4 p-6 sm:p-8" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="corp-name" className="label-field">
            Name
          </label>
          <input
            id="corp-name"
            className="input-field"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            autoComplete="name"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="corp-company" className="label-field">
            Company
          </label>
          <input
            id="corp-company"
            className="input-field"
            value={fields.company}
            onChange={(e) => set("company", e.target.value)}
            autoComplete="organization"
          />
          {errors.company && <p className="mt-1 text-xs text-red-700">{errors.company}</p>}
        </div>
        <div>
          <label htmlFor="corp-email" className="label-field">
            Email
          </label>
          <input
            id="corp-email"
            type="email"
            className="input-field"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            autoComplete="email"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="corp-phone" className="label-field">
            Phone
          </label>
          <input
            id="corp-phone"
            type="tel"
            className="input-field"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            autoComplete="tel"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="corp-count" className="label-field">
            Number of gifts
          </label>
          <input
            id="corp-count"
            type="number"
            min={1}
            className="input-field"
            value={fields.giftCount}
            onChange={(e) => set("giftCount", e.target.value)}
          />
          {errors.giftCount && (
            <p className="mt-1 text-xs text-red-700">{errors.giftCount}</p>
          )}
        </div>
        <div>
          <label htmlFor="corp-budget" className="label-field">
            Budget / gift (CAD)
          </label>
          <input
            id="corp-budget"
            className="input-field"
            value={fields.budget}
            onChange={(e) => set("budget", e.target.value)}
            placeholder="e.g. $120–180 per gift"
          />
          {errors.budget && <p className="mt-1 text-xs text-red-700">{errors.budget}</p>}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="corp-date" className="label-field">
            Event / needed-by date
          </label>
          <input
            id="corp-date"
            type="date"
            className="input-field"
            value={fields.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
          />
          {errors.eventDate && (
            <p className="mt-1 text-xs text-red-700">{errors.eventDate}</p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="corp-details" className="label-field">
            Details
          </label>
          <textarea
            id="corp-details"
            rows={5}
            className="input-field resize-y"
            value={fields.details}
            onChange={(e) => set("details", e.target.value)}
            placeholder="Occasion, branding needs, dietary notes, delivery locations…"
          />
          {errors.details && <p className="mt-1 text-xs text-red-700">{errors.details}</p>}
        </div>
      </div>

      <button type="submit" className="btn-gold w-full sm:w-auto">
        Let’s Create Something Exceptional
      </button>

      {sent && (
        <p className="text-sm text-deep-espresso/75" role="status">
          Thank you — your inquiry looks complete. Email delivery to our concierge team requires
          a backend or form service before launch. Please also reach us at{" "}
          <span className="text-antique-rose">hello@velora.example</span>.
        </p>
      )}
    </form>
  );
}
