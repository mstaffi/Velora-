"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  BUILD_BASE_FEE,
  boxColours,
  boxSizes,
  calculateBuildPrice,
  findOption,
  florals,
  personalItems,
  ribbonColours,
  treats,
  type BuildConfig,
} from "@/data/buildYourOwn";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

const steps = [
  "Box size",
  "Box colour",
  "Treats",
  "Florals",
  "Personal item",
  "Message",
  "Ribbon",
  "Inspiration",
  "Review",
] as const;

const defaultConfig: BuildConfig = {
  sizeId: "classic",
  colourId: "dusty-rose",
  treatIds: ["belgian-truffles"],
  floralId: "dried-bouquet",
  personalId: "candle",
  message: "",
  ribbonId: "champagne-satin",
};

export default function BuildYourOwnClient() {
  const { addItem } = useCart();
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<BuildConfig>(defaultConfig);
  const [fileName, setFileName] = useState<string | undefined>();
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  const price = useMemo(() => calculateBuildPrice(config), [config]);
  const colour = findOption(boxColours, config.colourId);
  const size = findOption(boxSizes, config.sizeId);
  const floral = findOption(florals, config.floralId);
  const personal = findOption(personalItems, config.personalId);
  const ribbon = findOption(ribbonColours, config.ribbonId);
  const selectedTreats = treats.filter((t) => config.treatIds.includes(t.id));

  function toggleTreat(id: string) {
    setConfig((prev) => {
      if (id === "none-treats") {
        return { ...prev, treatIds: ["none-treats"] };
      }
      const withoutNone = prev.treatIds.filter((t) => t !== "none-treats");
      const exists = withoutNone.includes(id);
      const next = exists ? withoutNone.filter((t) => t !== id) : [...withoutNone, id];
      return { ...prev, treatIds: next.length ? next : ["none-treats"] };
    });
  }

  function validateStep(): boolean {
    setError("");
    if (step === 2 && config.treatIds.length === 0) {
      setError("Select at least one treat option (or “No treats”).");
      return false;
    }
    if (step === 5 && config.message.trim().length > 400) {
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
      `Colour: ${colour?.name}`,
      `Treats: ${selectedTreats.map((t) => t.name).join(", ")}`,
      `Florals: ${floral?.name}`,
      `Personal: ${personal?.name}`,
      `Ribbon: ${ribbon?.name}`,
      fileName ? `Inspiration: ${fileName}` : null,
      config.message.trim() ? `Message: ${config.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join(" · ");

    addItem({
      id: `custom-${Date.now()}`,
      name: "Custom VELORA Gift Box",
      price,
      image:
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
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
        <h1 className="section-heading mt-2">Build Your Own Gift Box</h1>
        <p className="section-sub">
          Compose a personalized luxury gift — step by step — with a live preview and price in
          CAD.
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
              <legend className="font-display text-2xl text-deep-espresso">Choose box size</legend>
              <div className="mt-6 grid gap-3">
                {boxSizes.map((opt) => (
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
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Box colour</legend>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {boxColours.map((opt) => (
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

          {step === 2 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">
                Chocolates, candy & snacks
              </legend>
              <div className="mt-6 grid gap-3">
                {treats.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                      config.treatIds.includes(opt.id)
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10"
                    }`}
                  >
                    <span className="flex items-center gap-2 text-deep-espresso">
                      <input
                        type="checkbox"
                        checked={config.treatIds.includes(opt.id)}
                        onChange={() => toggleTreat(opt.id)}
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

          {step === 3 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Flowers & décor</legend>
              <div className="mt-6 grid gap-3">
                {florals.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                      config.floralId === opt.id
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="floral"
                        checked={config.floralId === opt.id}
                        onChange={() => setConfig((c) => ({ ...c, floralId: opt.id }))}
                        className="accent-[#C5A078]"
                      />
                      {opt.name}
                    </span>
                    <span className="text-sm">{formatCad(opt.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 4 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Personalized items</legend>
              <div className="mt-6 grid gap-3">
                {personalItems.map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex cursor-pointer items-center justify-between gap-4 rounded-sm border p-4 ${
                      config.personalId === opt.id
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="personal"
                        checked={config.personalId === opt.id}
                        onChange={() => setConfig((c) => ({ ...c, personalId: opt.id }))}
                        className="accent-[#C5A078]"
                      />
                      {opt.name}
                    </span>
                    <span className="text-sm">{formatCad(opt.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {step === 5 && (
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
              <p className="mt-2 text-xs text-deep-espresso/45">
                {config.message.length}/400
              </p>
            </div>
          )}

          {step === 6 && (
            <fieldset>
              <legend className="font-display text-2xl text-deep-espresso">Ribbon colour</legend>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ribbonColours.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setConfig((c) => ({ ...c, ribbonId: opt.id }))}
                    className={`rounded-sm border p-4 text-left ${
                      config.ribbonId === opt.id
                        ? "border-champagne-gold ring-1 ring-champagne-gold/40"
                        : "border-deep-espresso/10"
                    }`}
                    aria-pressed={config.ribbonId === opt.id}
                  >
                    <span
                      className="mb-3 block h-3 w-full rounded-full"
                      style={{ background: opt.swatch }}
                    />
                    <span className="text-sm text-deep-espresso">{opt.name}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          )}

          {step === 7 && (
            <div>
              <h2 className="font-display text-2xl text-deep-espresso">
                Inspiration / reference image
              </h2>
              <p className="mt-2 text-sm text-deep-espresso/60">
                Optional. Upload a mood, palette, or packaging reference. Files stay on your
                device until a backend is connected — we store only the filename for your cart
                note.
              </p>
              <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-sm border border-dashed border-deep-espresso/20 bg-white/50 px-6 py-12 text-center transition hover:border-champagne-gold">
                <span className="text-sm text-deep-espresso/70">
                  {fileName ? fileName : "Choose an image (JPG, PNG, WEBP)"}
                </span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 5 * 1024 * 1024) {
                      setError("Please choose an image under 5 MB.");
                      return;
                    }
                    setError("");
                    setFileName(file.name);
                    setConfig((c) => ({ ...c, referenceImageName: file.name }));
                  }}
                />
              </label>
            </div>
          )}

          {step === 8 && (
            <div>
              <h2 className="font-display text-2xl text-deep-espresso">Review your composition</h2>
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Size</dt>
                  <dd>{size?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Colour</dt>
                  <dd>{colour?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Treats</dt>
                  <dd className="text-right">{selectedTreats.map((t) => t.name).join(", ")}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Florals</dt>
                  <dd>{floral?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Personal item</dt>
                  <dd>{personal?.name}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                  <dt className="text-deep-espresso/60">Ribbon</dt>
                  <dd>{ribbon?.name}</dd>
                </div>
                {config.message.trim() && (
                  <div className="border-b border-deep-espresso/8 pb-2">
                    <dt className="text-deep-espresso/60">Message</dt>
                    <dd className="mt-1 italic text-deep-espresso/80">“{config.message.trim()}”</dd>
                  </div>
                )}
                {fileName && (
                  <div className="flex justify-between gap-4 border-b border-deep-espresso/8 pb-2">
                    <dt className="text-deep-espresso/60">Inspiration file</dt>
                    <dd>{fileName}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4 pt-2 text-base font-medium">
                  <dt>Total</dt>
                  <dd>{formatCad(price)} CAD</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-deep-espresso/50">
                Includes studio base fee of {formatCad(BUILD_BASE_FEE)}.
              </p>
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
                  Your custom box is in the bag.{" "}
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
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80"
                alt="Live preview inspiration — luxury gift composition"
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
                className="absolute bottom-6 left-6 right-6 h-2.5 rounded-full shadow-soft transition duration-500"
                style={{ backgroundColor: ribbon?.swatch ?? "#C5A078" }}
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
              <h3 className="font-display text-2xl text-deep-espresso">Your VELORA box</h3>
              <ul className="space-y-1.5 text-sm text-deep-espresso/70">
                <li>{size?.name} · {colour?.name}</li>
                <li>{selectedTreats.map((t) => t.name).join(", ")}</li>
                <li>{floral?.name} · {personal?.name}</li>
                <li>Ribbon: {ribbon?.name}</li>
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
