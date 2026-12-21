"use client";

import { useEffect, useRef, useState } from "react";

export function SlidingTabs<T extends string>({
  items,
  value,
  onChange,
  label,
  className,
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ x: 0, y: 0, w: 0, h: 0 });

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const measure = () => {
      const active = node.querySelector<HTMLElement>("[data-on='true']");
      if (!active) return;
      setPill({ x: active.offsetLeft, y: active.offsetTop, w: active.offsetWidth, h: active.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [value, items]);

  return (
    <div ref={root} className={`seg ${className ?? ""}`} role="tablist" aria-label={label}>
      <span
        className="seg-pill"
        aria-hidden="true"
        style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
      />
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          role="tab"
          data-on={item.id === value ? "true" : "false"}
          aria-selected={item.id === value}
          className={item.id === value ? "on" : ""}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
