"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { collections, colourThemes, type ColourThemeId } from "@/data/collections";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const [personalization, setPersonalization] = useState("");
  const [colourId, setColourId] = useState<ColourThemeId>(product.colourTheme);
  const [upgradeIds, setUpgradeIds] = useState<string[]>([]);
  const [delivery, setDelivery] = useState<"delivery" | "pickup">("delivery");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const collection = collections.find((c) => c.slug === product.collection);
  const availableThemes = colourThemes.filter((t) => product.colourOptions.includes(t.id));
  const selectedTheme = colourThemes.find((t) => t.id === colourId);

  const upgradesTotal = useMemo(
    () =>
      product.upgrades
        .filter((u) => upgradeIds.includes(u.id))
        .reduce((sum, u) => sum + u.price, 0),
    [product.upgrades, upgradeIds]
  );

  const unitPrice = product.price + upgradesTotal;

  function toggleUpgrade(id: string) {
    setUpgradeIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleAdd() {
    setError("");
    if (qty < 1) {
      setError("Quantity must be at least 1.");
      return;
    }
    const selectedUpgrades = product.upgrades.filter((u) => upgradeIds.includes(u.id));
    addItem({
      id: `product-${product.id}-${colourId}-${upgradeIds.slice().sort().join("-")}-${delivery}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: unitPrice,
      quantity: qty,
      image: product.images[0],
      personalMessage: message.trim() || undefined,
      customizationSummary: [
        `Colour: ${selectedTheme?.name ?? colourId}`,
        delivery === "delivery" ? "Delivery" : "Pickup",
        personalization.trim() ? `Personalization: ${personalization.trim()}` : null,
        selectedUpgrades.length
          ? `Upgrades: ${selectedUpgrades.map((u) => `${u.name} (+${formatCad(u.price)})`).join(", ")}`
          : null,
      ]
        .filter(Boolean)
        .join(" · "),
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <nav className="mb-8 text-sm text-deep-espresso/55" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/shop" className="hover:text-deep-espresso">
              Shop Personal Gifts
            </Link>
          </li>
          <li aria-hidden>/</li>
          {collection && (
            <>
              <li>
                <Link
                  href={`/shop?collection=${collection.slug}`}
                  className="hover:text-deep-espresso"
                >
                  {collection.name}
                </Link>
              </li>
              <li aria-hidden>/</li>
            </>
          )}
          <li className="text-deep-espresso">{product.name}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-rose-beige">
            <Image
              src={product.images[activeImage]}
              alt={`${product.name} — image ${activeImage + 1}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex gap-3 overflow-x-auto">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-sm border transition ${
                  i === activeImage
                    ? "border-champagne-gold"
                    : "border-transparent opacity-80 hover:opacity-100"
                }`}
                aria-label={`Show image ${i + 1}`}
                aria-pressed={i === activeImage}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
            {collection?.name ?? "Signature Edit"}
            {selectedTheme ? ` · ${selectedTheme.name}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl text-deep-espresso sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl text-deep-espresso/85">
            {formatCad(unitPrice)} CAD
            {upgradesTotal > 0 && (
              <span className="ml-2 text-sm text-deep-espresso/50">
                (base {formatCad(product.price)} + upgrades)
              </span>
            )}
          </p>
          <p className="mt-6 text-base leading-relaxed text-deep-espresso/70">
            {product.description}
          </p>

          <div className="mt-8">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-deep-espresso/60">
              What’s included
            </h2>
            <ul className="mt-3 space-y-2">
              {product.includes.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-deep-espresso/75">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-champagne-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-deep-espresso/60">
              Colour options
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {availableThemes.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setColourId(theme.id)}
                  className={`inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition ${
                    colourId === theme.id
                      ? "border-champagne-gold bg-rose-beige/50 text-deep-espresso"
                      : "border-deep-espresso/12 bg-white/40 text-deep-espresso/70"
                  }`}
                  aria-pressed={colourId === theme.id}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-deep-espresso/15"
                    style={{ background: theme.swatch }}
                    aria-hidden
                  />
                  {theme.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <label htmlFor="personalization" className="label-field">
              Personalization
            </label>
            <input
              id="personalization"
              value={personalization}
              onChange={(e) => setPersonalization(e.target.value)}
              className="input-field"
              placeholder="Recipient name, monogram, or short note for the card"
              maxLength={120}
            />
          </div>

          <div className="mt-4">
            <label htmlFor="personal-message" className="label-field">
              Gift message
            </label>
            <textarea
              id="personal-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="input-field resize-y"
              placeholder="A few thoughtful words for the recipient…"
              maxLength={400}
            />
          </div>

          <div className="mt-8">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-deep-espresso/60">
              Upgrades
            </h2>
            <p className="mt-1 text-sm text-deep-espresso/55">
              Optional add-ons with prices shown — totals update live.
            </p>
            <div className="mt-4 grid gap-3">
              {product.upgrades.map((upgrade) => {
                const checked = upgradeIds.includes(upgrade.id);
                return (
                  <label
                    key={upgrade.id}
                    className={`flex cursor-pointer items-start justify-between gap-4 rounded-sm border p-4 transition ${
                      checked
                        ? "border-champagne-gold bg-rose-beige/40"
                        : "border-deep-espresso/10 hover:border-deep-espresso/25"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleUpgrade(upgrade.id)}
                        className="mt-1 accent-[#C5A078]"
                      />
                      <span>
                        <span className="block font-medium text-deep-espresso">
                          {upgrade.name}
                        </span>
                        {upgrade.description && (
                          <span className="mt-0.5 block text-sm text-deep-espresso/60">
                            {upgrade.description}
                          </span>
                        )}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm text-deep-espresso/70">
                      +{formatCad(upgrade.price)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="qty" className="label-field">
                Quantity
              </label>
              <input
                id="qty"
                type="number"
                min={1}
                max={20}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="input-field"
              />
            </div>
            <div>
              <span className="label-field">Delivery or pickup</span>
              <div className="flex gap-2">
                {(["delivery", "pickup"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDelivery(opt)}
                    className={`flex-1 rounded-sm border px-3 py-3 text-[11px] uppercase tracking-[0.14em] transition ${
                      delivery === opt
                        ? "border-deep-espresso bg-deep-espresso text-warm-ivory"
                        : "border-deep-espresso/15 bg-white/50 text-deep-espresso/70"
                    }`}
                    aria-pressed={delivery === opt}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

          <button type="button" onClick={handleAdd} className="btn-primary mt-6 w-full sm:w-auto">
            {added ? "Added to bag" : `Add to Cart · ${formatCad(unitPrice * qty)}`}
          </button>

          <p className="mt-4 text-xs leading-relaxed text-deep-espresso/50">
            Delivery scheduling and payment are collected at checkout. Live payment processing
            requires Stripe or Shopify before launch — checkout will not fake a successful payment.
          </p>
        </div>
      </div>
    </div>
  );
}
