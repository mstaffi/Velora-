"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

const DISCOUNT_CODES: Record<string, number> = {
  VELORA10: 0.1,
  WELCOME5: 0.05,
};

type FormState = {
  recipientName: string;
  recipientEmail: string;
  giftMessage: string;
  fulfilment: "delivery" | "pickup";
  preferredDate: string;
  address1: string;
  address2: string;
  city: string;
  province: string;
  postal: string;
  billingSame: boolean;
  billName: string;
  billAddress1: string;
  billCity: string;
  billProvince: string;
  billPostal: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
};

const initial: FormState = {
  recipientName: "",
  recipientEmail: "",
  giftMessage: "",
  fulfilment: "delivery",
  preferredDate: "",
  address1: "",
  address2: "",
  city: "",
  province: "ON",
  postal: "",
  billingSame: true,
  billName: "",
  billAddress1: "",
  billCity: "",
  billProvince: "ON",
  billPostal: "",
  cardName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
};

export default function CheckoutClient() {
  const { items, subtotal, hydrated } = useCart();
  const [form, setForm] = useState<FormState>(initial);
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [codeError, setCodeError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedValid, setSubmittedValid] = useState(false);

  const discountRate = appliedCode ? DISCOUNT_CODES[appliedCode] ?? 0 : 0;
  const discount = useMemo(() => subtotal * discountRate, [subtotal, discountRate]);
  const total = Math.max(0, subtotal - discount);

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    setSubmittedValid(false);
  }

  function applyCode() {
    setCodeError("");
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setCodeError("Enter a discount code.");
      return;
    }
    if (!DISCOUNT_CODES[normalized]) {
      setCodeError("This code is not valid.");
      setAppliedCode(null);
      return;
    }
    setAppliedCode(normalized);
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.recipientName.trim()) next.recipientName = "Recipient name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.recipientEmail.trim())) {
      next.recipientEmail = "Enter a valid email.";
    }
    if (!form.preferredDate) next.preferredDate = "Preferred date is required.";
    if (form.fulfilment === "delivery") {
      if (!form.address1.trim()) next.address1 = "Street address is required.";
      if (!form.city.trim()) next.city = "City is required.";
      if (!form.province.trim()) next.province = "Province is required.";
      if (!/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/.test(form.postal.trim())) {
        next.postal = "Enter a valid Canadian postal code.";
      }
    }
    if (!form.billingSame) {
      if (!form.billName.trim()) next.billName = "Billing name is required.";
      if (!form.billAddress1.trim()) next.billAddress1 = "Billing address is required.";
      if (!form.billCity.trim()) next.billCity = "Billing city is required.";
      if (!form.billPostal.trim()) next.billPostal = "Billing postal code is required.";
    }
    if (!form.cardName.trim()) next.cardName = "Name on card is required.";
    if (!/^\d{13,19}$/.test(form.cardNumber.replace(/\s/g, ""))) {
      next.cardNumber = "Enter a valid card number (digits only for this preview UI).";
    }
    if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry.trim())) {
      next.cardExpiry = "Use MM/YY format.";
    }
    if (!/^\d{3,4}$/.test(form.cardCvc.trim())) {
      next.cardCvc = "Enter a valid CVC.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmittedValid(false);
    if (!validate()) return;
    setSubmittedValid(true);
  }

  if (!hydrated) {
    return <div className="container-page py-20 text-deep-espresso/60">Loading checkout…</div>;
  }

  if (items.length === 0) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="section-heading">Checkout</h1>
        <p className="mt-4 text-deep-espresso/65">Your bag is empty.</p>
        <Link href="/shop" className="btn-primary mt-6 inline-flex">
          Shop gifts
        </Link>
      </div>
    );
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="section-heading">Checkout</h1>
      <p className="section-sub">
        Complete your details below. Payment and order placement are not processed yet — this
        form validates your information and prepares a Stripe/Shopify-ready UI.
      </p>

      <div
        className="mt-6 rounded-sm border border-champagne-gold/40 bg-champagne-gold/10 px-4 py-3 text-sm text-deep-espresso/80"
        role="status"
      >
        <strong className="font-medium">Before launch:</strong> connect Stripe or Shopify
        Payments, shipping rates, tax calculation, order emails, and inventory. No payment will
        be charged and no order will be placed from this preview.
      </div>

      <form onSubmit={onSubmit} className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.85fr]" noValidate>
        <div className="space-y-10">
          <section className="surface-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-deep-espresso">Recipient</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="recipientName" className="label-field">
                  Recipient name
                </label>
                <input
                  id="recipientName"
                  className="input-field"
                  value={form.recipientName}
                  onChange={(e) => setField("recipientName", e.target.value)}
                  autoComplete="name"
                />
                {errors.recipientName && (
                  <p className="mt-1 text-xs text-red-700">{errors.recipientName}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="recipientEmail" className="label-field">
                  Recipient / contact email
                </label>
                <input
                  id="recipientEmail"
                  type="email"
                  className="input-field"
                  value={form.recipientEmail}
                  onChange={(e) => setField("recipientEmail", e.target.value)}
                  autoComplete="email"
                />
                {errors.recipientEmail && (
                  <p className="mt-1 text-xs text-red-700">{errors.recipientEmail}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="giftMessage" className="label-field">
                  Gift message
                </label>
                <textarea
                  id="giftMessage"
                  rows={3}
                  className="input-field resize-y"
                  value={form.giftMessage}
                  onChange={(e) => setField("giftMessage", e.target.value)}
                  maxLength={400}
                />
              </div>
            </div>
          </section>

          <section className="surface-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-deep-espresso">Delivery or pickup</h2>
            <div className="mt-5 flex gap-2">
              {(["delivery", "pickup"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setField("fulfilment", opt)}
                  className={`flex-1 rounded-sm border px-3 py-3 text-[11px] uppercase tracking-[0.14em] ${
                    form.fulfilment === opt
                      ? "border-deep-espresso bg-deep-espresso text-warm-ivory"
                      : "border-deep-espresso/15 bg-white/50"
                  }`}
                  aria-pressed={form.fulfilment === opt}
                >
                  {opt}
                </button>
              ))}
            </div>
            <div className="mt-4">
              <label htmlFor="preferredDate" className="label-field">
                Preferred {form.fulfilment === "delivery" ? "delivery" : "pickup"} date
              </label>
              <input
                id="preferredDate"
                type="date"
                className="input-field"
                value={form.preferredDate}
                onChange={(e) => setField("preferredDate", e.target.value)}
                min={new Date().toISOString().slice(0, 10)}
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>
              )}
            </div>

            {form.fulfilment === "delivery" && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="address1" className="label-field">
                    Street address
                  </label>
                  <input
                    id="address1"
                    className="input-field"
                    value={form.address1}
                    onChange={(e) => setField("address1", e.target.value)}
                    autoComplete="shipping address-line1"
                  />
                  {errors.address1 && (
                    <p className="mt-1 text-xs text-red-700">{errors.address1}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="address2" className="label-field">
                    Apt / suite (optional)
                  </label>
                  <input
                    id="address2"
                    className="input-field"
                    value={form.address2}
                    onChange={(e) => setField("address2", e.target.value)}
                    autoComplete="shipping address-line2"
                  />
                </div>
                <div>
                  <label htmlFor="city" className="label-field">
                    City
                  </label>
                  <input
                    id="city"
                    className="input-field"
                    value={form.city}
                    onChange={(e) => setField("city", e.target.value)}
                    autoComplete="shipping address-level2"
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="province" className="label-field">
                    Province
                  </label>
                  <input
                    id="province"
                    className="input-field"
                    value={form.province}
                    onChange={(e) => setField("province", e.target.value)}
                    autoComplete="shipping address-level1"
                  />
                  {errors.province && (
                    <p className="mt-1 text-xs text-red-700">{errors.province}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="postal" className="label-field">
                    Postal code
                  </label>
                  <input
                    id="postal"
                    className="input-field"
                    value={form.postal}
                    onChange={(e) => setField("postal", e.target.value)}
                    autoComplete="shipping postal-code"
                  />
                  {errors.postal && (
                    <p className="mt-1 text-xs text-red-700">{errors.postal}</p>
                  )}
                </div>
              </div>
            )}

            {form.fulfilment === "pickup" && (
              <p className="mt-4 text-sm text-deep-espresso/65">
                Pickup location (Ontario) will be confirmed by email once fulfilment is connected.
                Sample placeholder: Greater Toronto Area studio — exact address provided on order
                confirmation.
              </p>
            )}
          </section>

          <section className="surface-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-deep-espresso">Billing</h2>
            <label className="mt-4 flex items-center gap-2 text-sm text-deep-espresso/75">
              <input
                type="checkbox"
                checked={form.billingSame}
                onChange={(e) => setField("billingSame", e.target.checked)}
                className="accent-[#C5A078]"
              />
              Same as shipping / recipient address
            </label>
            {!form.billingSame && (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="billName" className="label-field">
                    Billing name
                  </label>
                  <input
                    id="billName"
                    className="input-field"
                    value={form.billName}
                    onChange={(e) => setField("billName", e.target.value)}
                  />
                  {errors.billName && (
                    <p className="mt-1 text-xs text-red-700">{errors.billName}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="billAddress1" className="label-field">
                    Billing address
                  </label>
                  <input
                    id="billAddress1"
                    className="input-field"
                    value={form.billAddress1}
                    onChange={(e) => setField("billAddress1", e.target.value)}
                  />
                  {errors.billAddress1 && (
                    <p className="mt-1 text-xs text-red-700">{errors.billAddress1}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="billCity" className="label-field">
                    City
                  </label>
                  <input
                    id="billCity"
                    className="input-field"
                    value={form.billCity}
                    onChange={(e) => setField("billCity", e.target.value)}
                  />
                  {errors.billCity && (
                    <p className="mt-1 text-xs text-red-700">{errors.billCity}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="billProvince" className="label-field">
                    Province
                  </label>
                  <input
                    id="billProvince"
                    className="input-field"
                    value={form.billProvince}
                    onChange={(e) => setField("billProvince", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="billPostal" className="label-field">
                    Postal code
                  </label>
                  <input
                    id="billPostal"
                    className="input-field"
                    value={form.billPostal}
                    onChange={(e) => setField("billPostal", e.target.value)}
                  />
                  {errors.billPostal && (
                    <p className="mt-1 text-xs text-red-700">{errors.billPostal}</p>
                  )}
                </div>
              </div>
            )}
          </section>

          <section className="surface-panel p-6 sm:p-8">
            <h2 className="font-display text-2xl text-deep-espresso">Payment</h2>
            <p className="mt-2 text-sm text-deep-espresso/60">
              Card fields are UI-only for future Stripe/Shopify integration. Submitting validates
              the form — it does not charge a card or place an order.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="cardName" className="label-field">
                  Name on card
                </label>
                <input
                  id="cardName"
                  className="input-field"
                  value={form.cardName}
                  onChange={(e) => setField("cardName", e.target.value)}
                  autoComplete="cc-name"
                />
                {errors.cardName && (
                  <p className="mt-1 text-xs text-red-700">{errors.cardName}</p>
                )}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="cardNumber" className="label-field">
                  Card number
                </label>
                <input
                  id="cardNumber"
                  className="input-field"
                  inputMode="numeric"
                  value={form.cardNumber}
                  onChange={(e) => setField("cardNumber", e.target.value)}
                  autoComplete="cc-number"
                  placeholder="•••• •••• •••• ••••"
                />
                {errors.cardNumber && (
                  <p className="mt-1 text-xs text-red-700">{errors.cardNumber}</p>
                )}
              </div>
              <div>
                <label htmlFor="cardExpiry" className="label-field">
                  Expiry (MM/YY)
                </label>
                <input
                  id="cardExpiry"
                  className="input-field"
                  value={form.cardExpiry}
                  onChange={(e) => setField("cardExpiry", e.target.value)}
                  autoComplete="cc-exp"
                  placeholder="MM/YY"
                />
                {errors.cardExpiry && (
                  <p className="mt-1 text-xs text-red-700">{errors.cardExpiry}</p>
                )}
              </div>
              <div>
                <label htmlFor="cardCvc" className="label-field">
                  CVC
                </label>
                <input
                  id="cardCvc"
                  className="input-field"
                  value={form.cardCvc}
                  onChange={(e) => setField("cardCvc", e.target.value)}
                  autoComplete="cc-csc"
                />
                {errors.cardCvc && (
                  <p className="mt-1 text-xs text-red-700">{errors.cardCvc}</p>
                )}
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="surface-panel p-6">
            <h2 className="font-display text-2xl text-deep-espresso">Order review</h2>
            <ul className="mt-4 space-y-3 border-b border-deep-espresso/10 pb-4">
              {items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-deep-espresso/75">
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatCad(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <label htmlFor="discount" className="label-field">
                Discount code
              </label>
              <div className="flex gap-2">
                <input
                  id="discount"
                  className="input-field"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. VELORA10"
                />
                <button type="button" onClick={applyCode} className="btn-secondary !px-4">
                  Apply
                </button>
              </div>
              {codeError && <p className="mt-1 text-xs text-red-700">{codeError}</p>}
              {appliedCode && (
                <p className="mt-1 text-xs text-antique-rose">
                  Applied {appliedCode} (−{Math.round(discountRate * 100)}%)
                </p>
              )}
            </div>

            <dl className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-deep-espresso/60">Subtotal</dt>
                <dd>{formatCad(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-antique-rose">
                  <dt>Discount</dt>
                  <dd>−{formatCad(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-deep-espresso/60">
                <dt>Shipping</dt>
                <dd>Calculated after integration</dd>
              </div>
              <div className="flex justify-between border-t border-deep-espresso/10 pt-3 text-base font-medium">
                <dt>Total (CAD)</dt>
                <dd>{formatCad(total)}</dd>
              </div>
            </dl>

            <button type="submit" className="btn-primary mt-6 w-full">
              Validate &amp; prepare payment
            </button>

            {submittedValid && (
              <div
                className="mt-4 rounded-sm border border-deep-espresso/15 bg-warm-ivory px-4 py-3 text-sm text-deep-espresso/80"
                role="status"
              >
                Details look valid. <strong>No payment was taken</strong> and{" "}
                <strong>no order was placed</strong>. Connect Stripe or Shopify Payments, plus
                shipping and order backend, before launch.
              </div>
            )}

            <Link href="/cart" className="mt-4 block text-center text-sm text-deep-espresso/60 hover:text-deep-espresso">
              Return to bag
            </Link>
          </div>
        </aside>
      </form>
    </div>
  );
}
