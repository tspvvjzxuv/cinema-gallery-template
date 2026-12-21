"use client";

import { useState } from "react";
import { copy } from "@/config/copy";
import { Magnetic, showToast } from "./motion";

export function DownloadButton({ href, filename }: { href: string; filename: string }) {
  const [state, setState] = useState<"idle" | "downloading" | "saved">("idle");

  return (
    <Magnetic>
      <a
        className={`btn btn-primary btn-download ${state !== "idle" ? "busy pulse" : ""}`}
        href={href}
        download={filename}
        onClick={() => {
          setState("downloading");
          showToast(copy.downloadStarted);
          window.setTimeout(() => setState("saved"), 800);
          window.setTimeout(() => setState("idle"), 2400);
        }}
      >
        <span className="dl-icon" aria-hidden="true">
          ↓
        </span>
        <span>
          {state === "downloading" ? copy.downloading : state === "saved" ? copy.saved : copy.freeDownload}
        </span>
      </a>
    </Magnetic>
  );
}
