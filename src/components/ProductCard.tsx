"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/data/products";
import { colourThemes } from "@/data/collections";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem({
      id: `product-${product.id}`,
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      customizationSummary: product.customizationAvailable
        ? "Customization available — add details at checkout"
        : undefined,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <article className="group flex flex-col">
      <Link
        href={`/shop/${product.slug}`}
        className="relative mb-4 block aspect-[4/5] overflow-hidden rounded-sm bg-rose-beige"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
        />
      </Link>
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-start justify-between gap-3">
          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-display text-xl leading-snug text-deep-espresso transition group-hover:text-[#5a433d]">
              {product.name}
            </h3>
          </Link>
          <p className="shrink-0 text-sm text-deep-espresso/80">{formatCad(product.price)}</p>
        </div>
        <p className="mb-3 text-sm leading-relaxed text-deep-espresso/65">
          {product.shortDescription}
        </p>
        <p className="mb-4 text-[11px] uppercase tracking-[0.14em] text-antique-rose">
          {colourThemes.find((t) => t.id === product.colourTheme)?.name ?? "Custom"}
          {" · "}
          {product.customizationAvailable ? "Customization available" : "Ready to gift"}
        </p>
        <div className="mt-auto flex gap-2">
          <button type="button" onClick={handleAdd} className="btn-primary flex-1 !py-3">
            {added ? "Added" : "Add to Cart"}
          </button>
          <Link
            href={`/shop/${product.slug}`}
            className="btn-secondary !px-4 !py-3"
            aria-label={`View ${product.name}`}
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}
