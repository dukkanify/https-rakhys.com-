"use client";

import { FormEvent, useState } from "react";
import { getMessages } from "@/lib/i18n";
import type { Locale } from "@/types";

export function ContactForm({ locale }: { locale: Locale }) {
  const m = getMessages(locale);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      mobile: String(form.get("mobile") || ""),
      message: String(form.get("message") || ""),
      locale,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("failed");
      setStatus("success");
      event.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="surface-panel space-y-4 p-6 md:p-7">
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-secondary">{m.name}</span>
        <input
          name="name"
          required
          minLength={2}
          className="w-full rounded-xl border border-line-input bg-white px-3.5 py-2.5 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-secondary">{m.email}</span>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-line-input bg-white px-3.5 py-2.5 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-secondary">{m.mobile}</span>
        <input
          name="mobile"
          className="w-full rounded-xl border border-line-input bg-white px-3.5 py-2.5 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-secondary">{m.message}</span>
        <textarea
          name="message"
          required
          minLength={5}
          rows={5}
          className="w-full rounded-xl border border-line-input bg-white px-3.5 py-2.5 outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/15"
        />
      </label>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-xl bg-primary px-4 py-3.5 font-semibold text-secondary transition hover:bg-primary-hover hover:text-white disabled:opacity-60"
      >
        {status === "loading"
          ? locale === "ar"
            ? "جاري الإرسال..."
            : "Sending..."
          : m.send}
      </button>
      {status === "success" ? (
        <p className="text-sm font-medium text-secondary">
          {locale === "ar" ? "تم إرسال رسالتك بنجاح." : "Your message was sent successfully."}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="text-sm font-medium text-red-600">
          {locale === "ar" ? "تعذر الإرسال. حاول مرة أخرى." : "Could not send. Please try again."}
        </p>
      ) : null}
    </form>
  );
}
