"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { collections, colourThemes, occasions } from "@/data/collections";
import { products } from "@/data/products";

export default function ShopClient() {
  const searchParams = useSearchParams();
  const collectionParam = searchParams.get("collection") ?? "all";
  const themeParam = searchParams.get("theme") ?? "all";
  const occasionParam = searchParams.get("occasion") ?? "all";
  const [collection, setCollection] = useState(collectionParam);
  const [theme, setTheme] = useState(themeParam);
  const [occasion, setOccasion] = useState(occasionParam);
  const [query, setQuery] = useState("");
  const [customOnly, setCustomOnly] = useState(false);

  useEffect(() => {
    setCollection(collectionParam);
  }, [collectionParam]);

  useEffect(() => {
    setTheme(themeParam);
  }, [themeParam]);

  useEffect(() => {
    setOccasion(occasionParam);
  }, [occasionParam]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (collection !== "all" && p.collection !== collection) return false;
      if (theme !== "all" && p.colourTheme !== theme) return false;
      if (occasion !== "all" && !p.occasions.includes(occasion)) return false;
      if (customOnly && !p.customizationAvailable) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [collection, theme, occasion, query, customOnly]);

  const shopOccasions = occasions.filter((o) => o.id !== "corporate");
  const shopThemes = colourThemes.filter((t) =>
    products.some((p) => p.colourTheme === t.id)
  );

  return (
    <div className="container-page py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.2em] text-antique-rose">
          Shop Personal Gifts
        </p>
        <h1 className="section-heading mt-2">Signature Candy Arrangements</h1>
        <p className="section-sub">
          Five house edits — The Blush Edit, The Blue Edit, The Colour Pop, The Chocolate Edit, and
          The VELORA Grand. Personalization, colour options, and upgrades with clear CAD pricing.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-4 border-y border-deep-espresso/10 py-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 gap-4 sm:grid-cols-3 lg:max-w-3xl">
          <div>
            <label htmlFor="shop-search" className="label-field">
              Search
            </label>
            <input
              id="shop-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search arrangements…"
              className="input-field"
            />
          </div>
          <div>
            <label htmlFor="shop-theme" className="label-field">
              Colour theme
            </label>
            <select
              id="shop-theme"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="input-field"
            >
              <option value="all">All themes</option>
              {shopThemes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="shop-occasion" className="label-field">
              Occasion
            </label>
            <select
              id="shop-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="input-field"
            >
              <option value="all">All occasions</option>
              {shopOccasions.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.name}
                </option>
              ))}
            </select>
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-deep-espresso/75">
          <input
            type="checkbox"
            checked={customOnly}
            onChange={(e) => setCustomOnly(e.target.checked)}
            className="h-4 w-4 rounded border-deep-espresso/30 text-champagne-gold focus:ring-champagne-gold"
          />
          Customization available only
        </label>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCollection("all")}
          className={`rounded-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition ${
            collection === "all"
              ? "bg-deep-espresso text-warm-ivory"
              : "bg-white/50 text-deep-espresso/70 hover:bg-rose-beige"
          }`}
        >
          All
        </button>
        {collections.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setCollection(c.slug)}
            className={`rounded-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition ${
              collection === c.slug
                ? "bg-deep-espresso text-warm-ivory"
                : "bg-white/50 text-deep-espresso/70 hover:bg-rose-beige"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="text-[11px] uppercase tracking-[0.14em] text-deep-espresso/50">
          Themes
        </span>
        <button
          type="button"
          onClick={() => setTheme("all")}
          className={`rounded-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition ${
            theme === "all"
              ? "bg-champagne-gold/40 text-deep-espresso"
              : "bg-white/40 text-deep-espresso/65 hover:bg-rose-beige"
          }`}
        >
          All
        </button>
        {shopThemes.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTheme(t.id)}
            className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] transition ${
              theme === t.id
                ? "bg-champagne-gold/40 text-deep-espresso"
                : "bg-white/40 text-deep-espresso/65 hover:bg-rose-beige"
            }`}
          >
            <span
              className="h-2.5 w-2.5 rounded-full border border-deep-espresso/15"
              style={{ background: t.swatch }}
              aria-hidden
            />
            {t.name}
          </button>
        ))}
      </div>

      <p className="mt-8 text-sm text-deep-espresso/55">
        {filtered.length} arrangement{filtered.length === 1 ? "" : "s"}
      </p>

      {filtered.length === 0 ? (
        <p className="mt-10 text-deep-espresso/70">
          No arrangements match your filters. Try another theme, occasion, or clear your search.
        </p>
      ) : (
        <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
