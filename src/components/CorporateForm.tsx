"use client";

import { FormEvent, useEffect, useState } from "react";

type Fields = {
  name: string;
  company: string;
  email: string;
  phone: string;
  giftType: string;
  giftCount: string;
  budget: string;
  eventDate: string;
  branding: string;
  details: string;
};

const empty: Fields = {
  name: "",
  company: "",
  email: "",
  phone: "",
  giftType: "employee-appreciation",
  giftCount: "",
  budget: "",
  eventDate: "",
  branding: "",
  details: "",
};

const giftTypes = [
  { value: "employee-appreciation", label: "Employee Appreciation" },
  { value: "client-gifting", label: "Client Gifting" },
  { value: "welcome-onboarding", label: "Welcome / Onboarding" },
  { value: "real-estate", label: "Real Estate Closing" },
  { value: "events", label: "Events & Experiences" },
  { value: "holiday", label: "Holiday Programs" },
  { value: "bulk", label: "Bulk Orders" },
  { value: "branded", label: "Branded / Logo Programs" },
];

export default function CorporateForm() {
  const [fields, setFields] = useState<Fields>(empty);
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

  function set<K extends keyof Fields>(key: K, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setStatus("idle");
    setServerError("");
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

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    setServerError("");

    try {
      const giftLabel =
        giftTypes.find((g) => g.value === fields.giftType)?.label ?? fields.giftType;
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "corporate",
          fields: {
            name: fields.name.trim(),
            company: fields.company.trim(),
            email: fields.email.trim(),
            phone: fields.phone.trim(),
            giftType: giftLabel,
            giftCount: fields.giftCount,
            budget: fields.budget.trim(),
            eventDate: fields.eventDate,
            branding: fields.branding.trim() || "Not specified",
            details: fields.details.trim(),
          },
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setStatus("failed");
        setServerError(
          data.error ||
            "Your inquiry could not be delivered. Please try again later."
        );
        window.setTimeout(() => {
          document.getElementById("corp-form-status")?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 50);
        return;
      }
      setStatus("sent");
      setFields(empty);
    } catch {
      setStatus("failed");
      setServerError(
        "Network error — your inquiry was not sent. Check your connection and try again."
      );
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface-panel space-y-4 p-6 sm:p-8" noValidate>
      {deliveryConfigured === false && (
        <p
          className="rounded-sm border border-antique-rose/40 bg-rose-beige/50 px-4 py-3 text-sm text-deep-espresso/80"
          role="status"
        >
          Online quote delivery isn’t connected on this deployment yet. You can still complete the
          form to validate your details, but submission will not reach the studio until email
          delivery is enabled.
        </p>
      )}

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
          <label htmlFor="corp-type" className="label-field">
            Gift program
          </label>
          <select
            id="corp-type"
            className="input-field"
            value={fields.giftType}
            onChange={(e) => set("giftType", e.target.value)}
          >
            {giftTypes.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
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
            placeholder="e.g. $85–155 per gift"
          />
          {errors.budget && <p className="mt-1 text-xs text-red-700">{errors.budget}</p>}
        </div>
        <div>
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
          <label htmlFor="corp-branding" className="label-field">
            Branding / logo needs (optional)
          </label>
          <input
            id="corp-branding"
            className="input-field"
            value={fields.branding}
            onChange={(e) => set("branding", e.target.value)}
            placeholder="Logo on card, ribbon colour match, bulk packaging…"
          />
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
            placeholder="Occasion, dietary notes, delivery locations, colour themes…"
          />
          {errors.details && <p className="mt-1 text-xs text-red-700">{errors.details}</p>}
        </div>
      </div>

      <button
        type="submit"
        className="btn-gold w-full sm:w-auto"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending…" : "Request a Corporate Quote"}
      </button>

      <div id="corp-form-status">
        {status === "sent" && (
          <p className="text-sm text-deep-espresso/75" role="status">
            Thank you — your corporate inquiry was delivered to the VELORA studio. We’ll reply by
            email.
          </p>
        )}
        {status === "failed" && serverError && (
          <p className="text-sm text-red-800" role="alert">
            {serverError}
          </p>
        )}
      </div>
    </form>
  );
}
