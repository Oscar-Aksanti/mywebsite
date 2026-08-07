"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      if (!res.ok) throw new Error("request_failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {/* Honeypot — hidden from real visitors via CSS, not display:none (bots skip that). */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-encre">
          {t("contact.form.name")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          placeholder={t("contact.form.namePlaceholder")}
          className="focus-ring w-full border border-ligne bg-white px-4 py-3 text-sm text-encre placeholder:text-ardoise/60"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-encre">
          {t("contact.form.email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder={t("contact.form.emailPlaceholder")}
          className="focus-ring w-full border border-ligne bg-white px-4 py-3 text-sm text-encre placeholder:text-ardoise/60"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-encre">
          {t("contact.form.message")}
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={5}
          maxLength={5000}
          rows={5}
          placeholder={t("contact.form.messagePlaceholder")}
          className="focus-ring w-full resize-none border border-ligne bg-white px-4 py-3 text-sm text-encre placeholder:text-ardoise/60"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="focus-ring inline-flex items-center justify-center rounded-full bg-encre px-7 py-3.5 text-sm font-medium text-papier transition-colors hover:bg-terracotta disabled:opacity-60"
      >
        {status === "sending" ? t("contact.form.sending") : t("contact.form.submit")}
      </button>

      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="text-sm text-terracotta">{t("contact.form.success")}</p>
        )}
        {status === "error" && (
          <p className="text-sm text-red-600">{t("contact.form.error")}</p>
        )}
      </div>
    </form>
  );
}
