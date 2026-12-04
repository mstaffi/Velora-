"use client";

import Image from "next/image";
import Link from "next/link";
import { formatCad } from "@/lib/format";
import { useCart } from "@/context/CartContext";

export default function CartClient() {
  const { items, subtotal, updateQuantity, removeItem, hydrated } = useCart();

  if (!hydrated) {
    return (
      <div className="container-page py-20 text-deep-espresso/60">Loading your bag…</div>
    );
  }

  return (
    <div className="container-page py-12 sm:py-16">
      <h1 className="section-heading">Your Bag</h1>
      <p className="section-sub">Review your selections. Prices in CAD. Cart saved on this device.</p>

      {items.length === 0 ? (
        <div className="mt-12 surface-panel p-10 text-center">
          <p className="font-display text-2xl text-deep-espresso">Your bag is empty</p>
          <p className="mt-2 text-sm text-deep-espresso/60">
            Discover curated gifts or compose your own.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/shop" className="btn-primary">
              Shop the Collection
            </Link>
            <Link href="/build-your-own" className="btn-secondary">
              Build Your Own
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <ul className="space-y-6">
            {items.map((item) => (
              <li
                key={`${item.id}-${item.customizationSummary}`}
                className="flex flex-col gap-4 border-b border-deep-espresso/10 pb-6 sm:flex-row"
              >
                <div className="relative h-36 w-full shrink-0 overflow-hidden rounded-sm bg-rose-beige sm:h-28 sm:w-24">
                  {item.image && (
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      {item.slug ? (
                        <Link
                          href={`/shop/${item.slug}`}
                          className="font-display text-xl text-deep-espresso hover:text-[#5a433d]"
                        >
                          {item.name}
                        </Link>
                      ) : (
                        <p className="font-display text-xl text-deep-espresso">{item.name}</p>
                      )}
                      {item.customizationSummary && (
                        <p className="mt-1 max-w-lg text-xs leading-relaxed text-deep-espresso/55">
                          {item.customizationSummary}
                        </p>
                      )}
                      {item.personalMessage && (
                        <p className="mt-1 text-xs italic text-deep-espresso/60">
                          “{item.personalMessage}”
                        </p>
                      )}
                    </div>
                    <p className="text-sm text-deep-espresso">
                      {formatCad(item.price * item.quantity)}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 text-sm text-deep-espresso/70">
                      Qty
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, Math.max(1, Number(e.target.value) || 1))
                        }
                        className="input-field !w-20 !py-2"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-[11px] uppercase tracking-[0.14em] text-antique-rose hover:text-deep-espresso"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="surface-panel h-fit p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl text-deep-espresso">Summary</h2>
            <div className="mt-4 flex justify-between text-sm">
              <span className="text-deep-espresso/60">Subtotal</span>
              <span>{formatCad(subtotal)}</span>
            </div>
            <p className="mt-2 text-xs text-deep-espresso/50">
              Shipping, taxes, and discounts calculated at checkout once payment and fulfilment
              are connected.
            </p>
            <Link href="/checkout" className="btn-primary mt-6 w-full">
              Proceed to Checkout
            </Link>
            <Link href="/shop" className="btn-secondary mt-3 w-full">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
