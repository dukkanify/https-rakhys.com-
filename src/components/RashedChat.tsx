"use client";

import { useState } from "react";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

function RashedAvatar() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#d7f7c8" />
      <path d="M12 28c4-14 36-14 40 0v6c-4 10-36 10-40 0z" fill="#1f2937" />
      <path d="M18 30c8-4 20-4 28 0v3c-8 3-20 3-28 0z" fill="#f8fafc" />
      <circle cx="32" cy="36" r="12" fill="#f2d0b0" />
      <rect x="22" y="34" width="20" height="4" rx="2" fill="#111827" opacity=".35" />
      <circle cx="26" cy="36" r="1.5" fill="#111827" />
      <circle cx="38" cy="36" r="1.5" fill="#111827" />
      <path d="M28 42c2 2 6 2 8 0" stroke="#b45309" strokeWidth="1.5" fill="none" />
      <path d="M24 46c5 6 11 6 16 0" fill="#0f766e" />
    </svg>
  );
}

export function RashedChat({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const [open, setOpen] = useState(true);

  return (
    <div className="pointer-events-none fixed bottom-4 start-4 z-50 flex items-end gap-2">
      {open ? (
        <div className="pointer-events-auto relative mb-1 max-w-[220px] rounded-2xl bg-secondary px-4 py-3 text-sm text-primary shadow-brand">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute end-2 top-1 text-primary/70"
          >
            ×
          </button>
          <p className="font-semibold">{m.rashed}</p>
          <p className="text-white/90">{m.rashedHello}</p>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-primary-soft shadow-brand"
        aria-label={m.rashed}
      >
        <RashedAvatar />
      </button>
    </div>
  );
}
