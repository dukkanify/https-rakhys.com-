"use client";

import { useState } from "react";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

function RashedAvatar() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#dff6d4" />
      <path d="M12 28c4-14 36-14 40 0v6c-4 10-36 10-40 0z" fill="#0f2a0b" />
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
  const [open, setOpen] = useState(false);

  return (
    <div className="pointer-events-none fixed bottom-5 start-5 z-50 flex items-end gap-2">
      {open ? (
        <div className="pointer-events-auto relative mb-1 max-w-[230px] rounded-2xl border border-primary/30 bg-secondary px-4 py-3 text-sm text-white shadow-brand">
          <button
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
            className="absolute end-2 top-1 text-primary/80"
          >
            ×
          </button>
          <p className="font-semibold text-primary">{m.rashed}</p>
          <p className="mt-1 text-white/90">{m.rashedHello}</p>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="pointer-events-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-primary/40 bg-primary-soft shadow-lift transition hover:scale-105"
        aria-label={m.rashed}
      >
        <RashedAvatar />
      </button>
    </div>
  );
}
