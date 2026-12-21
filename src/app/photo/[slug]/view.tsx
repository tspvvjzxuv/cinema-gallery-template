"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DownloadButton } from "@/components/download-button";
import { Magnetic } from "@/components/motion";
import { ProtectedImage } from "@/components/protected-image";
import { SlidingTabs } from "@/components/sliding-tabs";
import { copy } from "@/config/copy";
import { catalog, photoBySlug, type PhotoPublic } from "@/config/photos";
import { defaultPrintSize, site } from "@/config/site";
import { formatPrice, printAction, printSizeById } from "@/lib/print";

type Preview = "cinema" | "desktop" | "mobile" | "print";

let heldPhoto: PhotoPublic | null = null;
let heldCatalog: PhotoPublic[] = [];
let heldDirection: "next" | "prev" | "none" = "none";
let heldGlow: string | null = null;

export function PhotoView({ slug }: { slug: string }) {
  const router = useRouter();
  const stepping = heldDirection !== "none" && heldPhoto !== null && heldPhoto.slug !== slug;
  const [photo, setPhoto] = useState<PhotoPublic | null>(
    stepping || heldPhoto?.slug === slug ? heldPhoto : photoBySlug(slug) ?? null,
  );
  const [list, setList] = useState<PhotoPublic[]>(heldCatalog.length ? heldCatalog : catalog);
  const [preview, setPreview] = useState<Preview>("cinema");
  const [sizeId, setSizeId] = useState(defaultPrintSize);
  const [glowPrev, setGlowPrev] = useState<string | null>(heldGlow);
  const [direction, setDirection] = useState<"next" | "prev" | "none">(heldDirection);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const photoRef = useRef<PhotoPublic | null>(heldPhoto);

  useEffect(() => {
    const next = photoBySlug(slug) ?? null;
    let timer = 0;
    const current = photoRef.current;
    if (current && next && current.slug !== next.slug) {
      heldGlow = current.previewUrl;
      setGlowPrev(current.previewUrl);
      timer = window.setTimeout(() => {
        heldGlow = null;
        setGlowPrev(null);
      }, 700);
    }
    photoRef.current = next;
    heldPhoto = next;
    heldCatalog = catalog;
    setPhoto(next);
    setList(catalog);
    return () => window.clearTimeout(timer);
  }, [slug]);

  const index = list.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? list[index - 1] : list.length > 1 ? list[list.length - 1] : null;
  const next = index >= 0 && index < list.length - 1 ? list[index + 1] : list.length > 1 ? list[0] : null;

  function go(nextSlug: string | undefined, dir: "next" | "prev") {
    if (!nextSlug) return;
    heldDirection = dir;
    heldGlow = photoRef.current?.previewUrl ?? null;
    setDirection(dir);
    router.push(`/photo/${nextSlug}`);
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") router.push("/");
      if (event.key === "ArrowLeft" && previous) go(previous.slug, "prev");
      if (event.key === "ArrowRight" && next) go(next.slug, "next");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previous, next, router]);

  if (!photo) {
    return (
      <main className="panel">
        <p>{copy.missing}</p>
        <Link href="/" className="btn btn-ghost">
          {copy.back}
        </Link>
      </main>
    );
  }

  const number = index >= 0 ? String(index + 1).padStart(2, "0") : "01";
  const total = String(Math.max(list.length, 1)).padStart(2, "0");
  const size = printSizeById(sizeId);
  const action = printAction(photo, size);

  return (
    <main className="detail lightbox">
      <div className="lightbox-bar">
        <Link href="/" className="btn btn-ghost">
          {copy.back}
        </Link>
        <p className="lightbox-index">
          {number} / {total}
        </p>
        <Link href="/" className="btn btn-icon" aria-label={copy.closeLightbox}>
          ×
        </Link>
      </div>
      <div className="detail-layout">
        <div
          className="stage"
          onContextMenu={(event) => event.preventDefault()}
          onDragStart={(event) => event.preventDefault()}
          onTouchStart={(event) => {
            const point = event.changedTouches[0];
            touch.current = point ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchEnd={(event) => {
            const start = touch.current;
            const point = event.changedTouches[0];
            touch.current = null;
            if (!start || !point) return;
            const dx = point.clientX - start.x;
            const dy = point.clientY - start.y;
            if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
            go(dx > 0 ? previous?.slug : next?.slug, dx > 0 ? "prev" : "next");
          }}
        >
          <SlidingTabs
            className="preview-seg"
            label={copy.cinema}
            value={preview}
            onChange={(value) => {
              heldDirection = "none";
              setDirection("none");
              setPreview(value);
            }}
            items={(["cinema", "desktop", "mobile", "print"] as Preview[]).map((item) => ({
              id: item,
              label: copy[item],
            }))}
          />
          <div className="lightbox-stage">
            <div className="ambient" aria-hidden="true">
              {glowPrev ? (
                <img className="ambient-glow leaving" src={glowPrev} alt="" draggable={false} />
              ) : null}
              <img
                key={photo.previewUrl}
                className="ambient-glow"
                src={photo.previewUrl}
                alt=""
                draggable={false}
              />
            </div>
            {previous ? (
              <button
                type="button"
                className="btn btn-icon nav-btn prev"
                aria-label={copy.previous}
                onClick={() => go(previous.slug, "prev")}
              >
                ‹
              </button>
            ) : null}
            <div key={`${photo.slug}-${preview}`} className={`preview-pane ${direction}`}>
              {preview === "cinema" ? (
                <div className="frame-cinema">
                  <ProtectedImage src={photo.previewUrl} alt={photo.title} />
                </div>
              ) : null}
              {preview === "desktop" ? (
                <div className="mock-desktop">
                  <div className="screen">
                    <ProtectedImage src={photo.previewUrl} alt={photo.title} />
                  </div>
                </div>
              ) : null}
              {preview === "mobile" ? (
                <div className="mock-phone">
                  <div className="screen">
                    <ProtectedImage src={photo.previewUrl} alt={photo.title} />
                    <div className="clock">9:41</div>
                  </div>
                </div>
              ) : null}
              {preview === "print" ? (
                <div className="mock-print">
                  <div className="mat">
                    <ProtectedImage src={photo.previewUrl} alt={photo.title} />
                  </div>
                </div>
              ) : null}
            </div>
            {next ? (
              <button
                type="button"
                className="btn btn-icon nav-btn next"
                aria-label={copy.next}
                onClick={() => go(next.slug, "next")}
              >
                ›
              </button>
            ) : null}
          </div>
        </div>
        <aside className="buy">
          <p className="eyebrow">{copy[photo.category]}</p>
          <h1>{photo.title}</h1>
          <p className="lead">{photo.description}</p>
          <section className="offer-block free-block">
            <p className="group-label">{copy.freeNote}</p>
            <div className="offer">
              <div>
                <p>{copy.mobileWallpaper}</p>
                <p className="muted">{copy.free}</p>
              </div>
              <DownloadButton
                href={photo.mobileWallpaperUrl}
                filename={`${photo.slug}-mobile-wallpaper.jpg`}
              />
            </div>
            <div className="offer">
              <div>
                <p>{copy.pcWallpaper}</p>
                <p className="muted">{copy.free}</p>
              </div>
              <DownloadButton href={photo.pcWallpaperUrl} filename={`${photo.slug}-pc-wallpaper.jpg`} />
            </div>
          </section>
          <section className="offer-block print-block">
            <p className="group-label">{copy.printsNote}</p>
            <div className="offer">
              <div>
                <p>{copy.printSizes}</p>
                <div className="size-row">
                  {site.printSizes.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={sizeId === item.id ? "on" : ""}
                      onClick={() => setSizeId(item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <p className="muted">{formatPrice(size.price)}</p>
              </div>
              <Magnetic>
                <a
                  className="btn btn-primary"
                  href={action.href}
                  target={action.external ? "_blank" : undefined}
                  rel={action.external ? "noreferrer noopener" : undefined}
                >
                  {action.label}
                </a>
              </Magnetic>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
