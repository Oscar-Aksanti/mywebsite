"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { links } from "@/lib/data/links";

type Status = "idle" | "sent";

export function ContactForm() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<Status>("idle");

  // No backend involved: this opens the visitor's own mail app with the
  // message pre-filled — they hit send from their own inbox.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Nouveau message de ${name} — site web`);
    const body = encodeURIComponent(`${message}\n\n—\n${name}\n${email}`);
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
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
        className="focus-ring inline-flex items-center justify-center rounded-full bg-encre px-7 py-3.5 text-sm font-medium text-papier transition-colors hover:bg-terracottaDeep"
      >
        {t("contact.form.submit")}
      </button>

      <div role="status" aria-live="polite">
        {status === "sent" && (
          <p className="text-sm text-terracottaDeep">{t("contact.form.success")}</p>
        )}
      </div>
    </form>
  );
}
