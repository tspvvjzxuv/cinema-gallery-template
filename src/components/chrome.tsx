"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { copy } from "@/config/copy";
import { site } from "@/config/site";
import { ScrollEffects } from "./motion";

export function Footer() {
  return (
    <footer className="footer">
      <p>
        {site.name} · {copy.samples}
      </p>
      <p className="muted" style={{ marginTop: 10, maxWidth: "42rem" }}>
        {site.bio}
      </p>
      <p style={{ marginTop: 14, display: "flex", gap: 16, flexWrap: "wrap" }}>
        <a href={`mailto:${site.contactEmail}`}>{copy.contact}</a>
        {site.instagram ? (
          <a href={site.instagram} rel="noreferrer noopener" target="_blank">
            {copy.instagram}
          </a>
        ) : null}
      </p>
    </footer>
  );
}

export function Header() {
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        {site.name}
      </Link>
      <ScrollEffects />
      <nav className="topnav">
        {site.instagram ? (
          <a className="btn btn-ghost" href={site.instagram} rel="noreferrer noopener" target="_blank">
            {copy.instagram}
          </a>
        ) : null}
        <a className="btn btn-ghost" href={`mailto:${site.contactEmail}`}>
          {copy.contact}
        </a>
      </nav>
    </header>
  );
}

export function InstallHint() {
  const [mode, setMode] = useState<"android" | "ios" | null>(null);
  const [deferred, setDeferred] = useState<{ prompt: () => Promise<void> } | null>(null);

  useEffect(() => {
    if (localStorage.getItem("cg_install_dismissed") === "1") return;
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    if (standalone) return;
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (ios) setMode("ios");
    const onPrompt = (event: Event) => {
      event.preventDefault();
      const promptEvent = event as Event & { prompt: () => Promise<void> };
      setDeferred(promptEvent);
      setMode("android");
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (!mode) return null;
  return (
    <div className="install">
      {mode === "android" ? (
        <button
          type="button"
          className="btn btn-primary"
          onClick={async () => {
            await deferred?.prompt();
            setMode(null);
          }}
        >
          {copy.install}
        </button>
      ) : (
        <span>{copy.installIos}</span>
      )}
      <button
        type="button"
        className="btn btn-ghost"
        onClick={() => {
          localStorage.setItem("cg_install_dismissed", "1");
          setMode(null);
        }}
      >
        {copy.dismiss}
      </button>
    </div>
  );
}

export function RegisterSW() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);
  return null;
}

export function Grain() {
  return <div className="grain" aria-hidden="true" />;
}
