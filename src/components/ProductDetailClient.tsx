"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { collections, colourThemes } from "@/data/collections";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [message, setMessage] = useState("");
  const [delivery, setDelivery] = useState<"delivery" | "pickup">("delivery");
  const [customNote, setCustomNote] = useState("");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  const collection = collections.find((c) => c.slug === product.collection);
  const theme = colourThemes.find((t) => t.id === product.colourTheme);

  function handleAdd() {
    setError("");
    if (qty < 1) {
      setError("Quantity must be at least 1.");
      return;
    }
    addItem({
      id: `product-${product.id}-${delivery}-${message.slice(0, 12)}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      quantity: qty,
      image: product.images[0],
      personalMessage: message.trim() || undefined,
      customizationSummary: [
        delivery === "delivery" ? "Delivery" : "Pickup",
        customNote.trim() ? `Custom: ${customNote.trim()}` : null,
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
              Shop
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
          <div className="mt-3 flex gap-3">
            {product.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(i)}
                className={`relative h-20 w-16 overflow-hidden rounded-sm border transition ${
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
            {collection?.name ?? "Collection"}
            {theme ? ` · ${theme.name}` : ""}
          </p>
          <h1 className="mt-2 font-display text-4xl text-deep-espresso sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-xl text-deep-espresso/85">{formatCad(product.price)} CAD</p>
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

          {product.customizationAvailable && (
            <div className="mt-8">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-deep-espresso/60">
                Customization options
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.customizationOptions.map((opt) => (
                  <li
                    key={opt}
                    className="rounded-sm bg-rose-beige/70 px-3 py-1.5 text-xs text-deep-espresso/80"
                  >
                    {opt}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <label htmlFor="custom-note" className="label-field">
                  Customization notes
                </label>
                <input
                  id="custom-note"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  className="input-field"
                  placeholder="e.g. ribbon colour, monogram initials"
                />
              </div>
            </div>
          )}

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

          <div className="mt-4">
            <label htmlFor="personal-message" className="label-field">
              Personal gift message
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

          {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

          <button type="button" onClick={handleAdd} className="btn-primary mt-6 w-full sm:w-auto">
            {added ? "Added to bag" : "Add to Cart"}
          </button>

          <p className="mt-4 text-xs leading-relaxed text-deep-espresso/50">
            Delivery scheduling and payment are collected at checkout. Live payment processing
            requires Stripe or Shopify before launch.
          </p>
        </div>
      </div>
    </div>
  );
}
