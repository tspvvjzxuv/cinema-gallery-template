"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScrollEffects() {
  useEffect(() => {
    if (reducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      document.documentElement.style.setProperty("--scroll", progress.toFixed(4));
      const hero = document.querySelector<HTMLElement>(".hero");
      if (!hero) return;
      const shift = Math.min(window.scrollY, hero.offsetHeight);
      hero.style.setProperty("--hero-shift", `${(shift * 0.08).toFixed(1)}px`);
      hero.style.setProperty("--hero-fade", Math.max(0.15, 1 - shift / hero.offsetHeight).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return <span className="scroll-progress" aria-hidden="true" />;
}

export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  function reset() {
    const node = ref.current;
    if (!node) return;
    node.classList.remove("live");
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--mx", "50%");
    node.style.setProperty("--my", "40%");
    node.style.setProperty("--ox", "0px");
    node.style.setProperty("--oy", "0px");
  }

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const node = ref.current;
    if (!node) return;
    node.classList.add("live");
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
    node.style.setProperty("--ry", `${((x - 0.5) * 9).toFixed(2)}deg`);
    node.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    node.style.setProperty("--ox", `${((x - 0.5) * 10).toFixed(1)}px`);
    node.style.setProperty("--oy", `${((y - 0.5) * 8).toFixed(1)}px`);
  }

  return (
    <div ref={ref} className="tilt" onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </div>
  );
}

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate3d(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.18).toFixed(1)}px, 0)`;
  }

  function reset() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={`magnetic ${className ?? ""}`}
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerDown={reset}
    >
      {children}
    </div>
  );
}

export function ToastHost() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    let timer = 0;
    const onToast = (event: Event) => {
      const text = (event as CustomEvent<string>).detail;
      setMessage(text);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setMessage(""), 2200);
    };
    window.addEventListener("cg-toast", onToast);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("cg-toast", onToast);
    };
  }, []);

  if (!message) return null;
  return (
    <div className="toast" role="status">
      {message}
    </div>
  );
}

export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent("cg-toast", { detail: message }));
}
