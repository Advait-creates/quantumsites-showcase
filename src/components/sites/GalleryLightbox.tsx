"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { LeadPhoto } from "@/data/types";
import { photoSrc } from "@/lib/contact";
import type { SiteTheme } from "@/sites/themes";

type GalleryLightboxProps = {
  slug: string;
  photos: LeadPhoto[];
  theme: SiteTheme;
};

export function GalleryLightbox({ slug, photos, theme }: GalleryLightboxProps) {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    if (active === null) {
      return;
    }

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(null);
      }
      if (event.key === "ArrowRight") {
        setActive((current) =>
          current === null ? current : (current + 1) % photos.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((current) =>
          current === null
            ? current
            : (current - 1 + photos.length) % photos.length,
        );
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, photos.length]);

  const current = active === null ? null : photos[active];

  return (
    <>
      <div
        className={`grid gap-4 ${
          photos.length === 1
            ? "grid-cols-1"
            : photos.length === 2 || photos.length === 4
              ? "md:grid-cols-2"
              : "sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {photos.map((photo, index) => (
          <figure key={photo.file}>
            <button
              type="button"
              className="block w-full overflow-hidden rounded-[1.5rem] text-left"
              onClick={() => setActive(index)}
              aria-label={`Open photo: ${photo.alt}`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Image
                  src={photoSrc(slug, photo.file)}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </span>
            </button>
            <figcaption className="mt-2 text-sm leading-6" style={{ color: theme.muted }}>
              {photo.alt}
            </figcaption>
          </figure>
        ))}
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={photoSrc(slug, current.file)}
              alt={current.alt}
              width={1400}
              height={1050}
              className="mx-auto max-h-[78vh] w-auto rounded-2xl object-contain"
            />
            <p className="mt-4 text-center text-sm text-white">{current.alt}</p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <button
                type="button"
                className="rounded-full bg-white/15 px-4 py-2 text-sm text-white"
                onClick={() =>
                  setActive((value) =>
                    value === null ? value : (value - 1 + photos.length) % photos.length,
                  )
                }
              >
                Previous
              </button>
              <button
                type="button"
                className="rounded-full bg-white px-4 py-2 text-sm text-black"
                onClick={() => setActive(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="rounded-full bg-white/15 px-4 py-2 text-sm text-white"
                onClick={() =>
                  setActive((value) =>
                    value === null ? value : (value + 1) % photos.length,
                  )
                }
              >
                Next
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
