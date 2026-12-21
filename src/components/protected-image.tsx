"use client";

import type { ImgHTMLAttributes, MouseEvent } from "react";

function block(event: MouseEvent) {
  event.preventDefault();
}

export function ProtectedImage({
  className,
  alt,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <span
      className={`protect ${className ?? ""}`}
      onContextMenu={block}
      onDragStart={block}
    >
      <img {...props} alt={alt ?? ""} draggable={false} />
      <span className="protect-overlay" aria-hidden="true" onContextMenu={block} onDragStart={block} />
    </span>
  );
}
