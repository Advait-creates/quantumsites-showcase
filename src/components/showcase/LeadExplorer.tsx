"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Lead } from "@/data/types";
import { formatRating, formatReviewCount, photoSrc, telHref } from "@/lib/contact";

type LeadExplorerProps = {
  leads: Lead[];
  categories: string[];
  neighborhoods: string[];
};

export function LeadExplorer({
  leads,
  categories,
  neighborhoods,
}: LeadExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [neighborhood, setNeighborhood] = useState("All");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesQuery =
        needle.length === 0 ||
        [lead.name, lead.category, lead.neighborhood, lead.address, lead.tagline]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      const matchesCategory = category === "All" || lead.category === category;
      const matchesNeighborhood =
        neighborhood === "All" || lead.neighborhood === neighborhood;
      return matchesQuery && matchesCategory && matchesNeighborhood;
    });
  }, [category, leads, neighborhood, query]);

  return (
    <div>
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-[#3b3328]">
          Search businesses
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Name, street, category, or neighborhood"
            className="min-h-12 rounded-full border border-[#d8cbb8] bg-white px-5 text-base text-[#1c1712] outline-none ring-[#9a3412] focus:ring-2"
          />
        </label>

        <div>
          <p className="mb-2 text-xs tracking-[0.22em] text-[#7a6a58] uppercase">
            Category
          </p>
          <div className="flex flex-wrap gap-2">
            {["All", ...categories].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-3 py-2 text-sm ${
                  category === item
                    ? "bg-[#1c1712] text-[#f6f0e6]"
                    : "bg-white text-[#1c1712] ring-1 ring-[#d8cbb8]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <label className="grid max-w-sm gap-2 text-sm font-medium text-[#3b3328]">
          Neighborhood
          <select
            value={neighborhood}
            onChange={(event) => setNeighborhood(event.target.value)}
            className="min-h-12 rounded-full border border-[#d8cbb8] bg-white px-4 text-base"
          >
            {["All", ...neighborhoods].map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mt-6 text-sm text-[#7a6a58]">
        Showing {filtered.length} of {leads.length} ready-to-go sites
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {filtered.map((lead) => {
          const photo = lead.photos[0];
          return (
            <article
              key={lead.slug}
              className="overflow-hidden rounded-[1.75rem] border border-[#e4d8c6] bg-white shadow-[0_20px_50px_-36px_rgba(28,23,18,0.55)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#efe6d8]">
                <Image
                  src={photoSrc(lead.slug, photo.file)}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#f6f0e6] px-3 py-1 text-xs tracking-[0.14em] text-[#9a3412] uppercase">
                    {lead.category}
                  </span>
                  <span className="rounded-full bg-[#efe6d8] px-3 py-1 text-xs tracking-[0.14em] text-[#5c5146] uppercase">
                    {lead.neighborhood}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-3xl text-[#1c1712]">{lead.name}</h3>
                <p className="mt-3 text-sm leading-6 text-[#5c5146]">{lead.tagline}</p>
                <p className="mt-3 text-sm leading-6 text-[#5c5146]">
                  ★ {formatRating(lead.rating)} Google ·{" "}
                  {formatReviewCount(lead.reviewCount)} reviews
                </p>
                <p className="mt-2 text-sm">
                  <a className="underline underline-offset-4" href={telHref(lead.phone)}>
                    {lead.phone}
                  </a>
                </p>
                <a
                  href={`/sites/${lead.slug}`}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#9a3412] px-5 text-sm font-semibold text-white hover:bg-[#7c2d12]"
                >
                  Open Website →
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white p-6 text-[#5c5146]">
          No businesses match that search. Clear a filter or try another
          neighborhood.
        </p>
      ) : null}
    </div>
  );
}
