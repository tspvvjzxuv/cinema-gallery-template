"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { TiltCard } from "@/components/motion";
import { ProtectedImage } from "@/components/protected-image";
import { Reveal } from "@/components/reveal";
import { SlidingTabs } from "@/components/sliding-tabs";
import { copy } from "@/config/copy";
import { catalog, CATEGORIES, type Category } from "@/config/photos";

const FILTERS: Array<Category | "all"> = ["all", ...CATEGORIES];

export default function HomePage() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const photos = catalog;
  const visible = useMemo(
    () => (filter === "all" ? photos : photos.filter((photo) => photo.category === filter)),
    [photos, filter],
  );
  const hero = photos[0];
  const total = String(photos.length).padStart(2, "0");

  return (
    <main>
      {hero ? (
        <Link
          href={`/photo/${hero.slug}`}
          className="hero"
          onContextMenu={(event) => event.preventDefault()}
          onDragStart={(event) => event.preventDefault()}
        >
          <ProtectedImage
            src={hero.previewUrl}
            alt={hero.title}
            style={{ objectPosition: hero.objectPosition ?? "center 42%" }}
          />
          <div className="hero-vignette" />
          <div className="hero-copy">
            <p>{copy.gallery}</p>
            <h1>{hero.title}</h1>
            <span className="hero-scroll" aria-hidden="true" />
          </div>
        </Link>
      ) : (
        <section className="hero">
          <div className="hero-copy">
            <p>{copy.loading}</p>
            <h1>{copy.gallery}</h1>
          </div>
        </section>
      )}
      <section className="gallery">
        <p className="gallery-note">
          {copy.freeNote} {copy.printsNote}
        </p>
        <SlidingTabs
          className="filter-seg"
          label={copy.gallery}
          value={filter}
          onChange={setFilter}
          items={FILTERS.map((item) => ({ id: item, label: copy[item] }))}
        />
        <div className="grid">
          {visible.map((photo, index) => {
            const number = String(photos.findIndex((item) => item.slug === photo.slug) + 1).padStart(2, "0");
            return (
              <Reveal key={photo.slug} delay={(index % 3) * 90}>
                <TiltCard>
                  <Link
                    href={`/photo/${photo.slug}`}
                    className="card"
                    onContextMenu={(event) => event.preventDefault()}
                    onDragStart={(event) => event.preventDefault()}
                  >
                    <span className="card-frame">
                      <ProtectedImage
                        src={photo.previewUrl}
                        alt={photo.title}
                        style={{ objectPosition: photo.objectPosition ?? "center 50%" }}
                      />
                      <span className="card-sheen" aria-hidden="true" />
                      <span className="card-overlay">
                        <span className="card-index">
                          {number} / {total}
                        </span>
                        <span className="card-badge">{copy[photo.category]}</span>
                        <strong>{photo.title}</strong>
                      </span>
                    </span>
                    <h2>{photo.title}</h2>
                    <p>
                      {copy[photo.category]} · {copy.free}
                    </p>
                  </Link>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
