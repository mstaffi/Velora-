"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  accessories,
  calculateBuildPrice,
  candyChoices,
  chocolateChoices,
  colourThemes,
  findOption,
  packagingOptions,
  sizes,
  type BuildConfig,
} from "@/data/buildYourOwn";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

const steps = [
  "Size",
  "Candy & chocolate",
  "Colour theme",
  "Packaging",
  "Message",
  "Name / logo",
  "Accessories",
  "Preview",
] as const;

const defaultConfig: BuildConfig = {
  sizeId: "classic",
  candyIds: ["wrapped-assorted"],
  chocolateId: "none-chocolate",
  colourId: "pink",
  packagingId: "cellophane-classic",
  message: "",
  nameOrLogo: "",
  accessoryIds: ["message-card"],
};

export default function BuildYourOwnClient() {
  const { addItem } = useCart();
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<BuildConfig>(defaultConfig);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const price = useMemo(() => calculateBuildPrice(config), [config]);
  const size = findOption(sizes, config.sizeId);
  const colour = findOption(colourThemes, config.colourId);
  const packaging = findOption(packagingOptions, config.packagingId);
  const chocolate = findOption(chocolateChoices, config.chocolateId);
  const selectedCandy = candyChoices.filter((t) => config.candyIds.includes(t.id));
  const selectedAccessories = accessories.filter((a) => config.accessoryIds.includes(a.id));

  function toggleCandy(id: string) {
    setConfig((prev) => {
      if (id === "none-candy") {
        return { ...prev, candyIds: ["none-candy"] };
      }
      const withoutNone = prev.candyIds.filter((t) => t !== "none-candy");
      const exists = withoutNone.includes(id);
      const next = exists ? withoutNone.filter((t) => t !== id) : [...withoutNone, id];
      return { ...prev, candyIds: next.length ? next : ["wrapped-assorted"] };
    });
  }

  function toggleAccessory(id: string) {
    setConfig((prev) => {
      if (id === "none-accessory") {
        return { ...prev, accessoryIds: ["none-accessory"] };
      }
      const withoutNone = prev.accessoryIds.filter((t) => t !== "none-accessory");
      const exists = withoutNone.includes(id);
      const next = exists ? withoutNone.filter((t) => t !== id) : [...withoutNone, id];
      return { ...prev, accessoryIds: next.length ? next : ["none-accessory"] };
    });
  }

  function validateStep(): boolean {
    setError("");
    if (step === 1 && config.candyIds.length === 0) {
      setError("Select at least one candy option.");
      return false;
    }
    if (step === 4 && config.message.trim().length > 400) {
      setError("Message must be 400 characters or fewer.");
      return false;
    }
    return true;
  }

  function next() {
    if (!validateStep()) return;
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function back() {
    setError("");
    setStep((s) => Math.max(s - 1, 0));
  }

  function addToCart() {
    const summary = [
      `Size: ${size?.name}`,
      `Candy: ${selectedCandy.map((t) => t.name).join(", ")}`,
      `Chocolate: ${chocolate?.name}`,
      `Theme: ${colour?.name}`,
      `Packaging: ${packaging?.name}`,
      `Accessories: ${selectedAccessories.map((a) => a.name).join(", ")}`,
      config.nameOrLogo.trim() ? `Name/logo: ${config.nameOrLogo.trim()}` : null,
      config.message.trim() ? `Message: ${config.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      id: `custom-${Date.now()}`,
      name: "Custom VELORA Arrangement",
      price,
      image:
        "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80",
      personalMessage: config.message.trim() || undefined,
      customizationSummary: summary,
      isCustomBuild: true,
    });
    setAdded(true);
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
          Concierge studio
        </p>
        <h1 className="section-heading mt-2">Build Your Own Gift</h1>
        <p className="section-sub">
          Choose size, candy and chocolate, colour theme, packaging, message, name or logo, and
          accessories — with a live preview and CAD price.
        </p>
      </div>

      <div className="mt-10 mb-8 overflow-x-auto">
        <ol className="flex min-w-max gap-2" aria-label="Build steps">
          {steps.map((label, i) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => {
                  if (i <= step) setStep(i);
                }}
                className={`rounded-sm px-3 py-2 text-[10px] uppercase tracking-[0.14em] transition sm:text-[11px] ${
                  i === step
                    ? "bg-deep-espresso text-warm-ivory"
                    : i < step
                      ? "bg-champagne-gold/30 text-deep-espresso"
                      : "bg-white/40 text-deep-espresso/45"
                }`}
                aria-current={i === step ? "step" : undefined}
              >
                {i + 1}. {label}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="surface-panel p-6 sm:p-8">
          {step === 0 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Choose size</legend>
              <div className="mt-6 grid gap-3">
                {sizes.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start justify-between gap-4 rounded-sm border p-4 transition ${
                      config.sizeId === opt.id
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10 hover:border-deep-espresso/25"
                    }`}
                  >
                    <span>
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="size"
                          checked={config.sizeId === opt.id}
                          onChange={() => setConfig((c) => ({ ...c, sizeId: opt.id }))}
                          className="accent-[#C5A078]"
                        />
                        <span className="font-medium text-deep-espresso">{opt.name}</span>
                      </span>
                      <span className="mt-1 block pl-6 text-sm text-deep-espresso/60">
                        {opt.description}
                      </span>
                    </span>
                    <span className="text-sm text-deep-espresso/70">{formatCad(opt.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <div className="space-y-8">
              <fieldset>
                <legend className="font-display text-2xl text-deep-espresso">Candy</legend>
                <div className="mt-6 grid gap-3">
                  {candyChoices.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                        config.candyIds.includes(opt.id)
                          ? "border-champagne-gold bg-rose-beige/40"
                          : "border-deep-espresso/10"
                      }`}
                    >
                      <span className="flex items-center gap-2 text-deep-espresso">
                        <input
                          type="checkbox"
                          checked={config.candyIds.includes(opt.id)}
                          onChange={() => toggleCandy(opt.id)}
                          className="accent-[#C5A078]"
                        />
                        {opt.name}
                      </span>
                      <span className="text-sm text-deep-espresso/70">
                        {opt.price ? `+${formatCad(opt.price)}` : "Base"}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="font-display text-xl text-deep-espresso">Chocolate</legend>
                <div className="mt-4 grid gap-3">
                  {chocolateChoices.map((opt) => (
                    <label
                      key={opt.id}
                      className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                        config.chocolateId === opt.id
                          ? "border-champagne-gold bg-rose-beige/40"
                          : "border-deep-espresso/10"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="chocolate"
                          checked={config.chocolateId === opt.id}
                          onChange={() => setConfig((c) => ({ ...c, chocolateId: opt.id }))}
                          className="accent-[#C5A078]"
                        />
                        {opt.name}
                      </span>
                      <span className="text-sm">{formatCad(opt.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Colour theme</legend>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {colourThemes.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, colourId: opt.id }))}
                    className={`rounded-sm border p-4 text-left transition ${
                      config.colourId === opt.id
                        ? "border-champagne-gold ring-1 ring-champagne-gold/40"
                        : "border-deep-espresso/10"
                    }`}
                    aria-pressed={config.colourId === opt.id}
                  >
                    <span
                      className="mb-3 block h-10 w-full rounded-sm border border-deep-espresso/10"
                      style={{ background: opt.swatch }}
                    />
                    <span className="block text-sm text-deep-espresso">{opt.name}</span>
                    <span className="text-xs text-deep-espresso/55">
                      {opt.price ? `+${formatCad(opt.price)}` : "Included"}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 3 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Packaging</legend>
              <div className="mt-6 grid gap-3">
                {packagingOptions.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-start justify-between gap-4 rounded-sm border p-4 ${
                      config.packagingId === opt.id
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10"
                    }`}
                  >
                    <span>
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="packaging"
                          checked={config.packagingId === opt.id}
                          onChange={() => setConfig((c) => ({ ...c, packagingId: opt.id }))}
                          className="accent-[#C5A078]"
                        />
                        <span className="font-medium text-deep-espresso">{opt.name}</span>
                      </span>
                      <span className="mt-1 block pl-6 text-sm text-deep-espresso/60">
                        {opt.description}
                      </span>
                    </span>
                    <span className="text-sm">{opt.price ? `+${formatCad(opt.price)}` : "Included"}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <div>
              <h2 className="font-display text-2xl text-deep-espresso">Custom message</h2>
              <p className="mt-2 text-sm text-deep-espresso/60">
                Optional — printed on a keepsake card.
              </p>
              <textarea
                className="input-field mt-6 min-h-36 resize-y"
                value={config.message}
                onChange={(e) => setConfig((c) => ({ ...c, message: e.target.value }))}
                maxLength={400}
                placeholder="Write a message that feels like you…"
                aria-label="Custom gift message"
              />
              <p className="mt-2 text-xs text-deep-espresso/45">{config.message.length}/400</p>
            </div>
          )}

          {step === 5 && (
            <div>
              <h2 className="font-display text-2xl text-deep-espresso">Name or logo</h2>
              <p className="mt-2 text-sm text-deep-espresso/60">
                Add a recipient name, monogram, or note that a logo file will follow for corporate
                cards (+{formatCad(8)} when provided).
              </p>
              <input
                className="input-field mt-6"
                value={config.nameOrLogo}
                onChange={(e) => setConfig((c) => ({ ...c, nameOrLogo: e.target.value }))}
                placeholder="e.g. For Maya · or Company logo on card"
                aria-label="Name or logo note"
                maxLength={120}
              />
            </div>
          )}

          {step === 6 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Accessories</legend>
              <div className="mt-6 grid gap-3">
                {accessories.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                      config.accessoryIds.includes(opt.id)
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-deep-espresso">
                      <input
                        type="checkbox"
                        checked={config.accessoryIds.includes(opt.id)}
                        onChange={() => toggleAccessory(opt.id)}
                        className="accent-[#C5A078]"
                      />
                      {opt.name}
                    </span>
                    <span className="text-sm text-deep-espresso/70">{formatCad(opt.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 7 && (
            <div>
              <h2 className="font-display text-2xl text-deep-espresso">Preview & add to cart</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Size</dt>
                  <dd>{size?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Candy</dt>
                  <dd className="text-right">{selectedCandy.map((t) => t.name).join(", ")}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Chocolate</dt>
                  <dd>{chocolate?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Colour</dt>
                  <dd>{colour?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Packaging</dt>
                  <dd>{packaging?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Accessories</dt>
                  <dd className="text-right">
                    {selectedAccessories.map((a) => a.name).join(", ")}
                  </dd>
                </div>
                {config.nameOrLogo.trim() && (
                  <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                    <dt className="text-deep-espresso/60">Name / logo</dt>
                    <dd className="text-right">{config.nameOrLogo.trim()}</dd>
                  </div>
                )}
                {config.message.trim() && (
                  <div className="border-b border-deep-espresso/8 pb-2">
                    <dt className="text-deep-espresso/60">Message</dt>
                    <dd className="mt-1 italic text-deep-espresso/80">
                      “{config.message.trim()}”
                    </dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-2 text-base font-medium">
                  <dt>Live total</dt>
                  <dd>{formatCad(price)} CAD</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={addToCart}
                className="btn-primary mt-6 w-full"
                disabled={added}
              >
                {added ? "Added to bag" : "Add to Cart"}
              </button>
              {added && (
                <p className="mt-3 text-sm text-antique-rose">
                  Your custom arrangement is in the bag.{" "}
                  <a href="/cart" className="underline underline-offset-2">
                    View cart
                  </a>
                </p>
              )}
            </div>
          )}

          {error && <p className="mt-4 text-sm text-red-700">{error}</p>}

          <div className="mt-8 flex justify-between gap-3">
            <button
              type="button"
              onClick={back}
              className="btn-secondary"
              disabled={step === 0}
            >
              Back
            </button>
            {step < steps.length - 1 && (
              <button type="button" onClick={next} className="btn-primary">
                Continue
              </button>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="surface-panel overflow-hidden">
            <div className="relative aspect-[5/4]">
              <Image
                src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=80"
                alt="Live preview — luxury candy arrangement"
                fill
                className="object-cover transition duration-700"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div
                className="absolute inset-0 transition duration-500"
                style={{
                  background: `linear-gradient(160deg, ${colour?.swatch ?? "#E8C9C9"}99 0%, transparent 55%)`,
                }}
                aria-hidden
              />
              <div
                className="absolute right-5 top-5 rounded-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-deep-espresso shadow-soft transition duration-500"
                style={{ backgroundColor: colour?.swatch ?? "#E8C9C9" }}
              >
                {colour?.name}
              </div>
            </div>
            <div className="space-y-3 p-6">
              <p className="text-[11px] uppercase tracking-[0.18em] text-antique-rose">
                Live preview
              </p>
              <h3 className="font-display text-2xl text-deep-espresso">Your VELORA gift</h3>
              <ul className="space-y-1.5 text-sm text-deep-espresso/70">
                <li>
                  {size?.name} · {colour?.name}
                </li>
                <li>{selectedCandy.map((t) => t.name).join(", ")}</li>
                <li>
                  {chocolate?.name} · {packaging?.name}
                </li>
              </ul>
              <p className="pt-2 font-display text-3xl text-deep-espresso">
                {formatCad(price)}
                <span className="ml-2 text-sm font-sans tracking-normal text-deep-espresso/50">
                  CAD
                </span>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
